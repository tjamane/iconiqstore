import { Check } from "lucide-react"

interface CheckoutStepsProps {
  currentStep: number
}

const steps = [
  { number: 1, title: "Shipping", description: "Delivery information" },
  { number: 2, title: "Payment", description: "Payment method" },
  { number: 3, title: "Review", description: "Review & place order" },
]

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div className="flex items-center">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                step.number < currentStep
                  ? "bg-green-500 border-green-500 text-white"
                  : step.number === currentStep
                    ? "border-black bg-black text-white"
                    : "border-gray-300 text-gray-300"
              }`}
            >
              {step.number < currentStep ? <Check className="w-4 h-4" /> : step.number}
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${step.number <= currentStep ? "text-black" : "text-gray-400"}`}>
                {step.title}
              </p>
              <p className={`text-xs ${step.number <= currentStep ? "text-gray-600" : "text-gray-400"}`}>
                {step.description}
              </p>
            </div>
          </div>
          {index < steps.length - 1 && (
            <div className={`flex-1 h-px mx-4 ${step.number < currentStep ? "bg-green-500" : "bg-gray-300"}`} />
          )}
        </div>
      ))}
    </div>
  )
}
