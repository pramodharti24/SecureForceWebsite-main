import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { CheckCircle, XCircle, AlertCircle, ArrowLeft } from "lucide-react";
import config from "../Config/config";

const PaymentStatusPage = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("Verifying payment...");
  const [details, setDetails] = useState(null);

  const orderId = searchParams.get("order_id");
  const userId = searchParams.get("user_id");
  const planId = searchParams.get("plan_id");
  const paymentId = searchParams.get("cf_payment_id");
  const paymentStatus = searchParams.get("payment_status");

  useEffect(() => {
    // If opened in a popup/modal, send status to parent window
    const sendStatusToParent = (data) => {
      if (window.opener) {
        window.opener.postMessage(
          {
            type: "PAYMENT_STATUS",
            ...data,
          },
          window.location.origin
        );
      }
    };

    const createSubscription = async (verificationData) => {
      try {
        // Get plan data from localStorage or URL params
        const planData = JSON.parse(
          localStorage.getItem("selectedPlan") || "{}"
        );
        const userIdToUse = userId || localStorage.getItem("userId");

        if (!userIdToUse || (!planData.id && !planId)) {
          console.error(
            "Missing userId or plan data for subscription creation"
          );
          return false;
        }
        console.log("UserId being used:", userIdToUse);
        const subscriptionPayload = {
          SoftwareID: 17,
          UserId: userIdToUse,

          Invoices: {
            order_amount:
              verificationData.data?.order_amount ||
              parseFloat(planData.price || 0),
            order_id: orderId,
            payment_amount:
              verificationData.data?.payment_amount ||
              parseFloat(planData.price || 0),
            payment_completion_time:
              verificationData.data?.payment_completion_time ||
              new Date().toISOString(),
            payment_currency: "INR",
            payment_status: "SUCCESS",
            payment_time:
              verificationData.data?.payment_time || new Date().toISOString(),
            referedBy: searchParams.get("referral") || "",
          },
          plans: [
            {
              PlanCount: 1,
              SubPlanId: planData.subPlanId || 1,
              PlanId: (planData.id || planId)?.toString() || "",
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
        return false;
      }
    };

    const verifyOrder = async () => {
      if (!orderId) {
        setStatus("error");
        setMessage("Invalid order ID.");
        sendStatusToParent({
          status: "error",
          message: "Invalid order ID",
          orderId,
        });
        return;
      }

      try {
        setMessage("Verifying payment...");

        const response = await axios.post(
          `${config.API_BASE_URL}/payment/verify/order/id`,
          { SoftwareID: 17, order_id: orderId },
          {
            headers: { "Content-Type": "application/json" },
            timeout: 15000,
          }
        );

        if (response.data.status === 200) {
          // Payment verified, now create subscription
          setMessage("Payment verified. Creating subscription...");

          const subscriptionSuccess = await createSubscription(response.data);

          if (subscriptionSuccess) {
            setStatus("success");
            setMessage(
              "Payment verified and subscription created successfully!"
            );
            setDetails({
              orderId,
              paymentId,
              amount: response.data.data?.amount,
              transactionTime: new Date().toLocaleString(),
            });

            sendStatusToParent({
              status: "success",
              message:
                "Payment verified and subscription created successfully!",
              orderId,
              data: response.data.data,
            });

            // Auto-close popup after 3 seconds if it's a popup
            if (window.opener) {
              setTimeout(() => {
                window.close();
              }, 3000);
            }
          } else {
            setStatus("failed");
            setMessage(
              "Payment verified but subscription creation failed. Please contact support."
            );
            sendStatusToParent({
              status: "failed",
              message: "Payment verified but subscription creation failed.",
              orderId,
            });
          }
        } else {
          setStatus("failed");
          setMessage(response.data.message || "Payment verification failed.");
          sendStatusToParent({
            status: "failed",
            message: response.data.message || "Payment verification failed.",
            orderId,
          });
        }
      } catch (error) {
        const errorMessage =
          error.response?.data?.message ||
          `Payment verification failed: ${error.message}`;
        setStatus("failed");
        setMessage(errorMessage);
        sendStatusToParent({
          status: "failed",
          message: errorMessage,
          orderId,
        });
      }
    };

    // Add a small delay to show the verifying state
    const timer = setTimeout(() => {
      verifyOrder();
    }, 1000);

    return () => clearTimeout(timer);
  }, [orderId, userId, planId, paymentId, paymentStatus, searchParams]);

  const handleRetry = () => {
    setStatus("verifying");
    setMessage("Verifying payment...");
    // Re-trigger verification
    window.location.reload();
  };

  const handleBackToDashboard = () => {
    if (window.opener) {
      window.close();
    } else {
      window.location.href = "http://192.168.1.193/hrms/";
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-16 h-16 text-green-500" />;
      case "failed":
        return <XCircle className="w-16 h-16 text-red-500" />;
      case "verifying":
      default:
        return (
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        );
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "success":
        return "text-green-600";
      case "failed":
        return "text-red-600";
      case "verifying":
      default:
        return "text-blue-600";
    }
  };

  const getBackgroundColor = () => {
    switch (status) {
      case "success":
        return "from-green-50 to-green-100";
      case "failed":
        return "from-red-50 to-red-100";
      case "verifying":
      default:
        return "from-blue-50 to-blue-100";
    }
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${getBackgroundColor()} flex items-center justify-center p-4`}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        {/* Status Icon */}
        <div className="flex justify-center mb-6">{getStatusIcon()}</div>

        {/* Status Message */}
        <h1 className={`text-2xl font-bold mb-4 ${getStatusColor()}`}>
          {status === "success" && "Payment & Subscription Successful!"}
          {status === "failed" && "Payment Processing Failed"}
          {status === "verifying" && "Processing Payment..."}
        </h1>

        <p className="text-gray-600 mb-6 leading-relaxed">{message}</p>

        {/* Payment Details */}
        {details && status === "success" && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold text-gray-700 mb-3">
              Transaction Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Order ID:</span>
                <span className="font-mono">{details.orderId}</span>
              </div>
              {details.paymentId && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Payment ID:</span>
                  <span className="font-mono">{details.paymentId}</span>
                </div>
              )}
              {details.amount && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Amount:</span>
                  <span className="font-semibold">₹{details.amount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Time:</span>
                <span>{details.transactionTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status:</span>
                <span className="text-green-600 font-semibold">
                  Subscription Active
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Order ID Display for Failed/Verifying Status */}
        {orderId && status !== "success" && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-500 mb-1">Order ID:</p>
            <p className="font-mono text-sm">{orderId}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {status === "success" && (
            <div className="space-y-3">
              <button
                onClick={handleBackToDashboard}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Continue to Login
              </button>
              {window.opener && (
                <p className="text-sm text-gray-500">
                  This window will close automatically in a few seconds...
                </p>
              )}
            </div>
          )}

          {status === "failed" && (
            <div className="space-y-3">
              <button
                onClick={handleRetry}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Retry Verification
              </button>
              <button
                onClick={handleBackToDashboard}
                className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors flex items-center justify-center"
              >
                <ArrowLeft size={18} className="mr-2" />
                Back to Home
              </button>
              <p className="text-sm text-gray-500">
                If the issue persists, please contact support with Order ID:{" "}
                {orderId}
              </p>
            </div>
          )}

          {status === "verifying" && (
            <div className="flex items-center justify-center text-sm text-gray-500">
              <AlertCircle size={16} className="mr-2" />
              Please wait while we confirm your payment and create your
              subscription...
            </div>
          )}
        </div>

        {/* Support Information */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            Need help? Contact support with your Order ID
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentStatusPage;
