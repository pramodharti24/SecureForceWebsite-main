// src/components/home/Pricing/Pricing.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import config from "../../../Config/config";
import SignupModal from "../../Auth/SignupModal";
import { Link } from "react-scroll";

const PricingSection = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    // Fetch active plans
    const fetchPlans = async () => {
      try {
        const response = await axios.post(
          `${config.API_BASE_URL}/plan/List/Active`,
          { SoftwareID: config.SOFTWARE_ID }
        );

        if (response.data.status === 200) {
          const formattedPlans = response.data.data.map((plan) => ({
            id: plan._id,
            name: plan.Name,
            description: plan.SubPlanDescription || plan.Description,
            price: plan.Amount || 0, // Use 0 if Price field doesn't exist
            duration: plan.Duration,
            features: plan.featureDescription
              ? plan.featureDescription.split("\n")
              : [],
            isTrial: plan.IsTrial,
            isIntroOffer: plan.IsIntroOffer,
            buttonText: plan.IsTrial ? "START TRIAL" : "BUY NOW",
          }));

          setPlans(formattedPlans);
        }
      } catch (error) {
        console.error("Error fetching plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="ml-3 text-gray-700">Loading plans...</p>
      </div>
    );
  }

  return (
    <>
      <section className="py-10 bg-secondary relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white bg-opacity-10 rounded-full blur-3xl transform -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white bg-opacity-10 rounded-full blur-3xl transform translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Pricing & Plans
            </h2>
            <p className="text-lg text-primary max-w-2xl mx-auto">
              Select the plan that best fits your organization's needs
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 shadow-2xl transition-all duration-300 hover:scale-105 bg-white group ${
                  plan.isIntroOffer
                    ? "ring-2 ring-blue-500 ring-opacity-50"
                    : ""
                }`}
              >
                {/* Popular Badge */}
                {plan.isIntroOffer && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      POPULAR
                    </span>
                  </div>
                )}

                {/* Trial Badge */}
                {plan.isTrial && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                      FREE TRIAL
                    </span>
                  </div>
                )}

                {/* Plan Name & Price */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {plan.description}
                  </p>

                  {/* Price Display */}
                  <div className="mb-2">
                    {plan.price > 0 ? (
                      <div>
                        <span className="text-3xl font-bold text-blue-600">
                          ₹{plan.price}
                        </span>
                        {plan.duration && (
                          <span className="text-gray-500 text-sm">
                            /{plan.duration} days
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-3xl font-bold text-green-600">
                        FREE
                      </span>
                    )}
                  </div>

                  {plan.duration && !plan.isTrial && (
                    <p className="text-gray-500 text-sm">
                      {plan.duration} days access
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {plan.features.length > 0 ? (
                    plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <span className="text-gray-700 text-sm leading-relaxed">
                          {feature.trim()}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="text-gray-700 text-sm">
                        All basic features included
                      </span>
                    </div>
                  )}
                </div>

                {/* Button */}
                <button
                  onClick={() => handlePlanSelect(plan)}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                    plan.isTrial
                      ? "bg-green-600 text-white hover:bg-green-700 hover:shadow-lg"
                      : plan.isIntroOffer
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transform hover:scale-105"
                      : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg"
                  }`}
                >
                  {plan.buttonText}
                </button>

                {/* Additional Info */}
                {plan.isTrial && (
                  <p className="text-center text-xs text-gray-500 mt-2">
                    No credit card required
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Need a custom solution?
              <Link
                to="ContactUs"
                smooth={true}
                duration={600}
                offset={-80}
                className="text-blue-600 hover:text-blue-800 font-medium ml-1"
              >
                Contact us
              </Link>
            </p>
            <div className="flex justify-center space-x-8 text-sm text-gray-500">
              <span>✓ 24/7 Support</span>
              <span>✓ Easy Setup</span>
              <span>✓ Money Back Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Signup Modal */}
      <SignupModal
        isOpen={isModalOpen}
        onClose={closeModal}
        selectedPlan={selectedPlan}
      />
    </>
  );
};

export default PricingSection;
