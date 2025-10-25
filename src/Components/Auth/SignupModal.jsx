import React, { useState, useEffect } from "react";
import {
  X,
  Eye,
  EyeOff,
  ArrowLeft,
  CreditCard,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import config from "../../Config/config";
import axios from "axios";
import { load } from "@cashfreepayments/cashfree-js";

const SignupModal = ({ isOpen, onClose, selectedPlan }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    otp: "",
    loginEmail: "",
    loginPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [paymentData, setPaymentData] = useState(null);
  const [userId, setUserId] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null); // 'pending', 'success', 'failed'
  const [verificationAttempts, setVerificationAttempts] = useState(0);

  // Listen for payment completion events from payment status page (fallback)
  useEffect(() => {
    const handlePaymentCallback = (event) => {
      if (event.origin !== window.location.origin) return;

      if (event.data && event.data.type === "PAYMENT_STATUS") {
        console.log("Received payment status from fallback:", event.data);

        if (event.data.status === "success") {
          setPaymentStatus("success");
          setErrors({});
          setTimeout(() => {
            setCurrentStep(4);
          }, 2000);
        } else if (event.data.status === "failed") {
          setPaymentStatus("failed");
          setErrors({
            payment: event.data.message || "Payment verification failed",
          });
        }
      }
    };

    // Listen for messages from payment status page
    window.addEventListener("message", handlePaymentCallback);

    return () => {
      window.removeEventListener("message", handlePaymentCallback);
    };
  }, []);

  // ===================== FORM HANDLERS =====================

  const handleInputChange = (e) => {  
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateSignupForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ""))) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ===================== SIGNUP =====================

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!validateSignupForm()) return;

    setLoading(true);
    try {
      const response = await axios.post(
        `${config.HRMS_BASE_URL}/auth/register`,
        {
          mobile: formData.mobile,
          password: formData.password,
          email: formData.email,
          name: {
            firstName: formData.firstName,
            lastName: formData.lastName,
          },
        }
      );

      if (response.data.status === 200) {
        setCurrentStep(2);
      }
    } catch (error) {
      setErrors({
        general:
          error.response?.data?.message || "Signup failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ===================== OTP VERIFICATION =====================

  const handleOTPVerification = async (e) => {
    e.preventDefault();
    if (!formData.otp.trim()) {
      setErrors({ otp: "OTP is required" });
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${config.HRMS_BASE_URL}/auth/verify`, {
        mobile: formData.mobile,
        otp: formData.otp,
      });

      if (response.data.status === 200) {
        const extractedUserId =
          response.data.data?._id ||
          response.data.data?.userId ||
          response.data.data?.id;

        if (!extractedUserId) {
          setErrors({
            otp: "Failed to get user information. Please try again.",
          });
          return;
        }

        setUserId(extractedUserId);

        if (selectedPlan && selectedPlan.price > 0) {
          setCurrentStep(3);
        } else {
          alert("Account created successfully! You can now login.");
          setCurrentStep(4);
        }
      }
    } catch (error) {
      setErrors({
        otp: error.response?.data?.message || "Invalid OTP. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ===================== CREATE SUBSCRIPTION =====================

  const createSubscription = async (verificationData) => {
    try {
      if (!userId || !selectedPlan) {
        console.error(
          "Missing userId or selectedPlan for subscription creation"
        );
        return false;
      }

      const subscriptionPayload = {
        SoftwareID: 17,
        UserId: parseInt(userId),
        Invoices: {
          order_amount:
            verificationData.data?.order_amount ||
            parseFloat(selectedPlan.price),
          order_id: paymentData?.order_id || verificationData.data?.order_id,
          payment_amount:
            verificationData.data?.payment_amount ||
            parseFloat(selectedPlan.price),
          payment_completion_time:
            verificationData.data?.payment_completion_time ||
            new Date().toISOString(),
          payment_currency: "INR",
          payment_status: "SUCCESS",
          payment_time:
            verificationData.data?.payment_time || new Date().toISOString(),
          referedBy: "", // You can add referral logic here if needed
        },
        plans: [
          {
            PlanCount: 1,
            SubPlanId: selectedPlan.subPlanId || 1,
            PlanId:
              selectedPlan.id?.toString() || selectedPlan._id?.toString() || "",
          },
        ],
      };

      console.log("Creating subscription with payload:", subscriptionPayload);

      const response = await axios.post(
        `${config.API_BASE_URL}/subscription/add/multiple`,
        subscriptionPayload,
        {
          headers: { "Content-Type": "application/json" },
          timeout: 15000,
        }
      );

      if (response.data.status === 200 || response.data.success) {
        console.log("Subscription created successfully:", response.data);
        return true;
      } else {
        console.error("Subscription creation failed:", response.data);
        return false;
      }
    } catch (error) {
      console.error("Error creating subscription:", error);
      setErrors((prev) => ({
        ...prev,
        subscription:
          error.response?.data?.message || "Failed to create subscription",
      }));
      return false;
    }
  };

  // ===================== VERIFY ORDER =====================

  const verifyOrder = async (orderId) => {
    if (!orderId) return;

    // Prevent multiple simultaneous verification attempts
    if (loading || verificationAttempts >= 3) return;

    setLoading(true);
    setErrors({});
    setVerificationAttempts((prev) => prev + 1);

    try {
      const payload = {
        SoftwareID: 17,
        order_id: orderId,
      };

      const response = await axios.post(
        `${config.API_BASE_URL}/payment/verify/order/id`,
        payload,
        {
          headers: { "Content-Type": "application/json" },
          timeout: 10000,
        }
      );

      if (response.data.status === 200) {
        // Payment verified successfully, now create subscription
        console.log("Payment verified, creating subscription...");
        const subscriptionSuccess = await createSubscription(response.data);

        if (subscriptionSuccess) {
          setPaymentStatus("success");
          setErrors({});
          // Auto-proceed to login after successful payment
          setTimeout(() => {
            setCurrentStep(4);
          }, 2000);
        } else {
          setPaymentStatus("failed");
          setErrors({
            payment:
              "Payment verified but subscription creation failed. Please contact support.",
          });
        }
      } else {
        setPaymentStatus("failed");
        setErrors({
          payment:
            response.data.message ||
            "Payment verification failed. Please contact support.",
        });
      }
    } catch (error) {
      setPaymentStatus("failed");
      setErrors({
        payment:
          error.response?.data?.message ||
          `Payment verification failed: ${error.message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  // ===================== PAYMENT =====================

  const initiateCashfreePayment = async (paymentData, orderId) => {
    try {
      if (!paymentData.payment_session_id) {
        setErrors({ payment: "Invalid payment session ID." });
        return;
      }

      const cashfree = await load({ mode: "sandbox" });
      if (!cashfree) {
        setErrors({ payment: "Failed to initialize Cashfree." });
        return;
      }

      const checkoutOptions = {
        paymentSessionId: paymentData.payment_session_id,
        redirectTarget: "_self", // Open in modal on same tab
        returnUrl: `${window.location.origin}/payment-status?order_id=${orderId}&user_id=${userId}&plan_id=${selectedPlan.id}`,
        onSuccess: async function (data) {
          console.log("Payment successful:", data);
          setPaymentStatus("pending");
          setErrors({});

          // Verify order and create subscription directly
          try {
            const verifyResponse = await axios.post(
              `${config.API_BASE_URL}/payment/verify/order/id`,
              {
                SoftwareID: 17,
                order_id: orderId,
              },
              {
                headers: { "Content-Type": "application/json" },
                timeout: 10000,
              }
            );

            if (verifyResponse.data.status === 200) {
              console.log("Payment verified, creating subscription...");
              const subscriptionSuccess = await createSubscription(
                verifyResponse.data
              );

              if (subscriptionSuccess) {
                setPaymentStatus("success");
                setTimeout(() => {
                  setCurrentStep(4);
                }, 2000);
              } else {
                setPaymentStatus("failed");
                setErrors({
                  payment:
                    "Payment verified but subscription creation failed. Please contact support.",
                });
              }
            } else {
              setPaymentStatus("failed");
              setErrors({
                payment:
                  "Payment verification failed after successful payment.",
              });
            }
          } catch (error) {
            setPaymentStatus("failed");
            setErrors({
              payment: "Error processing payment verification.",
            });
          }
        },
        onFailure: function (data) {
          console.log("Payment failed:", data);
          setPaymentStatus("failed");
          setErrors({
            payment: data.error?.message || "Payment failed. Please try again.",
          });
        },
        onClose: function () {
          console.log("Payment modal closed");
          // Start verification when modal is closed (fallback)
          if (paymentStatus !== "success") {
            setTimeout(() => {
              verifyOrder(orderId);
            }, 1000);
          }
        },
      };

      // Store plan data in localStorage for PaymentStatusPage access
      localStorage.setItem("selectedPlan", JSON.stringify(selectedPlan));
      localStorage.setItem("userId", userId);

      setPaymentStatus("pending");
      await cashfree.checkout(checkoutOptions);
    } catch (error) {
      setErrors({ payment: `Cashfree checkout failed: ${error.message}` });
      setPaymentStatus("failed");
    }
  };

  const generatePaymentOrder = async () => {
    if (!selectedPlan) {
      setErrors({ payment: "No plan selected." });
      return;
    }
    if (!userId) {
      setErrors({
        payment:
          "User verification required. Please complete OTP verification first.",
      });
      return;
    }

    setLoading(true);
    setErrors({});
    setPaymentStatus(null);

    try {
      const orderData = {
        SoftwareID: 17,
        customer_details: {
          customer_email: formData.email,
          customer_id: userId.toString(),
          customer_name: `${formData.firstName} ${formData.lastName}`,
          customer_phone: formData.mobile,
        },
        order_amount: parseFloat(selectedPlan.price),
        order_currency: "INR",
        plans: [
          {
            PlanCount: 1,
            SubPlanId: selectedPlan.subPlanId || 1,
            PlanId: selectedPlan.id?.toString() || "",
          },
        ],
        order_id: `ORDER_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        order_note: "SavePlanPaymentDetails",
      };

      const response = await axios.post(
        `${config.API_BASE_URL}/payment/generate/order/id`,
        orderData,
        {
          headers: { "Content-Type": "application/json" },
          timeout: 15000,
        }
      );

      if (response.data.status === 200) {
        if (!response.data.data?.payment_session_id) {
          setErrors({
            payment: "Invalid payment session received from server.",
          });
          return;
        }

        setPaymentData({
          ...response.data.data,
          order_id: orderData.order_id,
        });

        await initiateCashfreePayment(response.data.data, orderData.order_id);
      } else {
        setErrors({
          payment: response.data.message || "Failed to create payment order.",
        });
      }
    } catch (error) {
      if (error.response) {
        setErrors({
          payment:
            error.response.data?.message ||
            `Server error: ${error.response.status}`,
        });
      } else if (error.request) {
        setErrors({ payment: "Network error. Please check your connection." });
      } else {
        setErrors({ payment: `Error: ${error.message}` });
      }
    } finally {
      setLoading(false);
    }
  };

  // Manual verification retry
  const retryVerification = () => {
    if (paymentData?.order_id) {
      setVerificationAttempts(0);
      setPaymentStatus(null);
      verifyOrder(paymentData.order_id);
    }
  };

  // ===================== LOGIN =====================

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.loginEmail || !formData.loginPassword) {
      setErrors({ login: "Email and password are required" });
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${config.HRMS_BASE_URL}/auth/login`, {
        email: formData.loginEmail,
        password: formData.loginPassword,
      });

      if (response.data.success || response.data.status === 200) {
        const token = response.data.token || response.data.data?.token;
        const user = response.data.user || response.data.data?.user;

        if (token) {
          localStorage.setItem("token", token);
          localStorage.setItem("user", JSON.stringify(user));
          onClose();
          window.location.href = "/dashboard";
        }
      }
    } catch (error) {
      setErrors({
        login:
          error.response?.data?.message ||
          "Login failed. Please check your credentials.",
      });
    } finally {
      setLoading(false);
    }
  };

  const resendOTP = async () => {
    setLoading(true);
    try {
      await axios.post(`${config.HRMS_BASE_URL}/auth/resend-otp`, {
        email: formData.email,
      });
      alert("OTP sent successfully!");
    } catch (error) {
      setErrors({ otp: "Failed to resend OTP. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  // ===================== RENDER =====================

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            {currentStep > 1 && currentStep !== 3 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 className="text-xl font-bold">
              {currentStep === 1 && "Create Account"}
              {currentStep === 2 && "Verify OTP"}
              {currentStep === 3 && "Complete Payment"}
              {currentStep === 4 && "Login"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="px-6 py-3 border-b bg-gray-50">
          <div className="flex items-center justify-between text-xs">
            <div
              className={`flex items-center ${
                currentStep >= 1 ? "text-blue-600" : "text-gray-400"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  currentStep >= 1 ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                {currentStep > 1 ? <CheckCircle size={14} /> : "1"}
              </div>
              <span className="ml-2">Account</span>
            </div>
            <div
              className={`flex items-center ${
                currentStep >= 2 ? "text-blue-600" : "text-gray-400"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  currentStep >= 2 ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                {currentStep > 2 ? <CheckCircle size={14} /> : "2"}
              </div>
              <span className="ml-2">Verify</span>
            </div>
            {selectedPlan && selectedPlan.price > 0 && (
              <div
                className={`flex items-center ${
                  currentStep >= 3 ? "text-blue-600" : "text-gray-400"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    currentStep >= 3 ? "bg-blue-600 text-white" : "bg-gray-200"
                  }`}
                >
                  {currentStep > 3 ? <CheckCircle size={14} /> : "3"}
                </div>
                <span className="ml-2">Payment</span>
              </div>
            )}
            <div
              className={`flex items-center ${
                currentStep >= 4 ? "text-blue-600" : "text-gray-400"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  currentStep >= 4 ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                {currentStep > 4 ? (
                  <CheckCircle size={14} />
                ) : selectedPlan && selectedPlan.price > 0 ? (
                  "4"
                ) : (
                  "3"
                )}
              </div>
              <span className="ml-2">Login</span>
            </div>
          </div>
        </div>

        {/* Selected Plan Info */}
        {selectedPlan && (
          <div className="p-4 bg-blue-50 border-b">
            <p className="text-sm text-gray-600">Selected Plan:</p>
            <p className="font-semibold text-blue-600">{selectedPlan.name}</p>
            {selectedPlan.price > 0 && (
              <p className="text-sm text-gray-500">₹{selectedPlan.price}</p>
            )}
          </div>
        )}

        <div className="p-6">
          {/* Step 1: Signup Form */}
          {currentStep === 1 && (
            <form onSubmit={handleSignup} className="space-y-4">
              {errors.general && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {errors.general}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your first name"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your last name"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs">{errors.lastName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your mobile number"
                />
                {errors.mobile && (
                  <p className="text-red-500 text-xs">{errors.mobile}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10 ${
                      errors.password ? "border-red-300" : "border-gray-300"
                    }`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10 ${
                      errors.confirmPassword
                        ? "border-red-300"
                        : "border-gray-300"
                    }`}
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Login
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {currentStep === 2 && (
            <form onSubmit={handleOTPVerification} className="space-y-4">
              <div className="text-center mb-6">
                <p className="text-gray-600">
                  We've sent a verification code to
                </p>
                <p className="font-medium text-gray-800">{formData.email}</p>
              </div>

              {errors.otp && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {errors.otp}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Enter OTP
                </label>
                <input
                  type="text"
                  name="otp"
                  value={formData.otp}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg tracking-widest"
                  placeholder="000000"
                  maxLength="6"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Didn't receive the code?{" "}
                  <button
                    type="button"
                    onClick={resendOTP}
                    disabled={loading}
                    className="text-blue-600 hover:text-blue-800 font-medium disabled:text-blue-300"
                  >
                    Resend OTP
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* Step 3: Payment */}
          {currentStep === 3 && selectedPlan && (
            <div className="space-y-4">
              {errors.payment && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {errors.payment}
                </div>
              )}

              {/* Payment Status Display */}
              {paymentStatus && (
                <div
                  className={`p-4 rounded-lg border ${
                    paymentStatus === "success"
                      ? "bg-green-50 border-green-200"
                      : paymentStatus === "failed"
                      ? "bg-red-50 border-red-200"
                      : "bg-yellow-50 border-yellow-200"
                  }`}
                >
                  <div className="flex items-center">
                    {paymentStatus === "success" ? (
                      <CheckCircle className="text-green-600 mr-3" size={24} />
                    ) : paymentStatus === "failed" ? (
                      <AlertCircle className="text-red-600 mr-3" size={24} />
                    ) : (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-3"></div>
                    )}
                    <div>
                      <p
                        className={`font-medium ${
                          paymentStatus === "success"
                            ? "text-green-800"
                            : paymentStatus === "failed"
                            ? "text-red-800"
                            : "text-yellow-800"
                        }`}
                      >
                        {paymentStatus === "success" &&
                          "Payment & Subscription Successful!"}
                        {paymentStatus === "failed" && "Payment Failed"}
                        {paymentStatus === "pending" && "Processing Payment..."}
                      </p>
                      <p className="text-sm text-gray-600">
                        {paymentStatus === "success" &&
                          "Your subscription has been activated. You can now login."}
                        {paymentStatus === "failed" &&
                          "Please try again or contact support."}
                        {paymentStatus === "pending" &&
                          "Please wait while we process your payment and create your subscription."}
                      </p>
                    </div>
                  </div>

                  {paymentStatus === "failed" && paymentData?.order_id && (
                    <button
                      onClick={retryVerification}
                      disabled={loading}
                      className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:bg-blue-300"
                    >
                      {loading ? "Retrying..." : "Retry Verification"}
                    </button>
                  )}
                </div>
              )}

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border">
                <div className="flex items-center mb-4">
                  <CreditCard className="text-blue-600 mr-3" size={24} />
                  <h3 className="text-lg font-semibold text-gray-800">
                    Complete Your Purchase
                  </h3>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Plan:</span>
                    <span className="font-medium">{selectedPlan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-bold text-lg">
                      ₹{selectedPlan.price}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer:</span>
                    <span className="font-medium">
                      {formData.firstName} {formData.lastName}
                    </span>
                  </div>
                  {paymentData?.order_id && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order ID:</span>
                      <span className="font-mono text-sm">
                        {paymentData.order_id}
                      </span>
                    </div>
                  )}
                </div>

                {paymentStatus !== "success" && (
                  <button
                    onClick={() => {
                      console.log("Pay button clicked");
                      console.log("Current selectedPlan:", selectedPlan);
                      console.log("Current userId:", userId);
                      generatePaymentOrder();
                    }}
                    disabled={loading || paymentData}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        <CreditCard size={18} className="mr-2" />
                        Pay ₹{selectedPlan.price}
                      </>
                    )}
                  </button>
                )}

                <p className="text-xs text-gray-500 text-center mt-3">
                  Secure payment powered by Cashfree
                </p>
              </div>

              {/* Manual Order Verification Section */}
              {paymentData?.order_id && paymentStatus !== "success" && (
                <div className="bg-gray-50 p-4 rounded-lg border">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Payment Status Check
                  </h4>
                  <p className="text-xs text-gray-600 mb-3">
                    If you've completed the payment, click below to check the
                    status.
                  </p>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => verifyOrder(paymentData.order_id)}
                      disabled={loading}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:bg-blue-400"
                    >
                      {loading ? "Checking..." : "Check Payment Status"}
                    </button>
                    <button
                      onClick={() => {
                        window.open(
                          `/payment-status?order_id=${paymentData.order_id}&user_id=${userId}&plan_id=${selectedPlan.id}`,
                          "_blank",
                          "width=600,height=700,scrollbars=yes,resizable=yes"
                        );
                      }}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg text-sm hover:bg-gray-700"
                    >
                      Open Status Page
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Login Form */}
          {currentStep === 4 && (
            <div className="space-y-4">
              {/* Success message if coming from payment */}
              {paymentStatus === "success" && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <div>
                      <p className="font-medium text-green-800">
                        Payment & Subscription Successful!
                      </p>
                      <p className="text-sm text-green-600">
                        Your subscription is now active. Please login to
                        continue.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                {errors.login && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                    {errors.login}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="loginEmail"
                    value={formData.loginEmail}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    name="loginPassword"
                    value={formData.loginPassword}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your password"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Create Account
                    </button>
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignupModal;
