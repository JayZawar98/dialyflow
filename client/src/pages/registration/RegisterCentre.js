import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CentreRegistrationStepper from "../../components/CentreRegistrationStepper";

import BasicInfo from "./BasicInfo";
import Facilities from "./Facilities";
import MachinesAndChairs from "./MachinesAndChairs";
import PricingInsurance from "./PricingInsurance";

export default function RegisterCentre() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    basicInfo: {},
    facilities: {},
    machinesChairs: {},
    pricingInsurance: {},
  });

  return (
    <>
      <Navbar />

      <main className="bg-slate-50 min-h-screen pb-20">
        <div className="max-w-5xl mx-auto pt-10">
          <h1 className="text-3xl font-semibold text-center">
            Register Your Dialysis Centre
          </h1>
          <p className="text-center text-gray-500 mt-2">
            Join India’s leading dialysis booking platform
          </p>

          <CentreRegistrationStepper step={step} />

          <div className="bg-white rounded-xl shadow p-8 mt-8">
            {step === 1 && (
              <BasicInfo
                data={formData.basicInfo}
                setData={(d) =>
                  setFormData((p) => ({ ...p, basicInfo: d }))
                }
                onNext={() => setStep(2)}
              />
            )}

            {step === 2 && (
              <Facilities
                data={formData.facilities}
                setData={(d) =>
                  setFormData((p) => ({ ...p, facilities: d }))
                }
                onBack={() => setStep(1)}
                onNext={() => setStep(3)}
              />
            )}

            {step === 3 && (
              <MachinesAndChairs
                data={formData.machinesChairs}
                setData={(d) =>
                  setFormData((p) => ({ ...p, machinesChairs: d }))
                }
                onBack={() => setStep(2)}
                onNext={() => setStep(4)}
              />
            )}

            {step === 4 && (
              <PricingInsurance
                fullData={formData}
                data={formData.pricingInsurance}
                setData={(d) =>
                  setFormData((p) => ({ ...p, pricingInsurance: d }))
                }
                onBack={() => setStep(3)}
                onSubmit={() => navigate("/success")}
              />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
