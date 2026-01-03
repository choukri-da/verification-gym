// app/signup/[step]/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { ChevronLeft, ChevronRight, CheckCircle2, Loader2, User, Lock, Mail, Calendar, Users, Target } from "lucide-react";

// — Initialize Supabase client —
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Sport = { id: number; name: string };

export default function SignupStep() {
  const router = useRouter();
  const { step } = useParams();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  // — Parse “sports” from query string —
  const parseNumberArray = (key: string): number[] => {
    const raw = searchParams.get(key);
    if (!raw) return [];
    return raw.split(",").map((str) => Number(str)).filter((n) => !isNaN(n));
  };

  // — Initialize formData —
  const [formData, setFormData] = useState({
    nom: searchParams.get("nom") || "",
    prenom: searchParams.get("prenom") || "",
    email: searchParams.get("email") || "",
    password: searchParams.get("password") || "",
    age: Number(searchParams.get("age") || 0),
    gender: searchParams.get("gender") || "",
    sports: parseNumberArray("sports"),
  });

  const [sportsOptions, setSportsOptions] = useState<Sport[]>([]);

  // — Progress steps —
  const steps = [
    { number: 1, title: "Personal", icon: User },
    { number: 2, title: "Sports", icon: Target },
    { number: 3, title: "Review", icon: CheckCircle2 },
  ];

  // — Fetch all sports on mount —
  useEffect(() => {
    async function fetchSports() {
      setLoading(true);
      const { data: sports, error } = await supabase
        .from("Sport")
        .select("id_sport, Name");

      if (error) {
        console.error("Error fetching sports:", error);
        return;
      }

      setSportsOptions(
        (sports || []).map((row: any) => ({
          id: Number(row.id_sport),
          name: row.Name,
        }))
      );
      setLoading(false);
    }

    fetchSports();
  }, []);

  // — Handle all input & select changes —
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, type, value } = e.target;

    if (type === "select-multiple") {
      const options = (e.target as HTMLSelectElement).options;
      const values: number[] = [];
      for (let i = 0; i < options.length; i++) {
        if (options[i].selected) {
          values.push(Number(options[i].value));
        }
      }
      setFormData((prev) => ({
        ...prev,
        [name]: values,
      }));
    } else {
      const parsedValue = name === "age" ? Number(value) : value;
      setFormData((prev) => ({
        ...prev,
        [name]: parsedValue,
      }));
    }
  };

  // — Build a query string from the entire formData object —
  const buildQueryString = () => {
    const qs: Record<string, string> = {};
    Object.entries(formData).forEach(([key, val]) => {
      if (Array.isArray(val)) {
        qs[key] = val.join(",");
      } else {
        qs[key] = String(val);
      }
    });
    return new URLSearchParams(qs).toString();
  };

  // — Navigate to step —
  const handleNavigation = (nextStep: number) => {
    const queryString = buildQueryString();
    router.push(`/signup/${nextStep}?${queryString}`);
  };

  // — Final submission —
  const handleSubmit = async () => {
    setSubmitLoading(true);
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        router.push("/thank-you");
      } else {
        alert(`Failed to submit the form: ${data.error}`);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("An error occurred while submitting the form");
    } finally {
      setSubmitLoading(false);
    }
  };

  // — Field icons mapping —
  const fieldIcons: { [key: string]: React.ReactNode } = {
    nom: <User size={18} className="text-gray-400" />,
    prenom: <User size={18} className="text-gray-400" />,
    email: <Mail size={18} className="text-gray-400" />,
    password: <Lock size={18} className="text-gray-400" />,
    age: <Calendar size={18} className="text-gray-400" />,
    gender: <Users size={18} className="text-gray-400" />,
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-3 sm:p-4"
      style={{
        backgroundImage: "url('/pictures/Landingpage/Page1/Landing_page.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
      
      <div className="relative w-full max-w-md sm:max-w-lg mx-auto p-4 sm:p-6 md:p-8 border-2 rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-2xl bg-white/95 backdrop-blur-sm border-[#68071A]">
        
        {/* Progress Steps - Mobile Optimized */}
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          {steps.map((stepItem, index) => {
            const IconComponent = stepItem.icon;
            return (
              <div key={stepItem.number} className="flex items-center flex-1">
                <div className={`flex flex-col items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}>
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 font-semibold text-sm sm:text-base transition-all duration-300 ${
                    Number(step) === stepItem.number
                      ? 'bg-[#68071A] border-[#68071A] text-white transform scale-110'
                      : Number(step) > stepItem.number
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 text-gray-500 bg-white'
                  }`}>
                    {Number(step) > stepItem.number ? (
                      <CheckCircle2 size={16} className="sm:w-5 sm:h-5" />
                    ) : (
                      <IconComponent size={16} className="sm:w-5 sm:h-5" />
                    )}
                  </div>
                  <span className={`text-xs mt-1 sm:mt-2 font-medium text-center px-1 ${
                    Number(step) === stepItem.number ? 'text-[#68071A] font-bold' : 'text-gray-500'
                  }`}>
                    {stepItem.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-1 sm:mx-2 rounded-full transition-all duration-300 ${
                    Number(step) > stepItem.number ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Step 1: Personal Data */}
        {step === "1" && (
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#68071A] to-[#920C2A] bg-clip-text text-transparent mb-1 sm:mb-2">
                Personal Information
              </h2>
              <p className="text-xs sm:text-sm text-gray-600">Tell us about yourself</p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {["prenom", "nom"].map((field) => (
                  <div key={field} className="relative">
                    <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2 capitalize">
                      {field === "prenom" ? "First Name" : "Last Name"}
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        {fieldIcons[field]}
                      </div>
                      <input
                        type="text"
                        name={field}
                        placeholder={field === "prenom" ? "First name" : "Last name"}
                        className="w-full pl-10 pr-3 py-3 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#68071A] focus:ring-2 focus:ring-[#68071A]/20 outline-none transition-all duration-200 bg-white/80"
                        onChange={handleChange}
                        value={formData[field as keyof typeof formData] as string}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Email */}
              <div className="relative">
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">Email</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    {fieldIcons.email}
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="your.email@example.com"
                    className="w-full pl-10 pr-3 py-3 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#68071A] focus:ring-2 focus:ring-[#68071A]/20 outline-none transition-all duration-200 bg-white/80"
                    onChange={handleChange}
                    value={formData.email}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="relative">
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">Password</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    {fieldIcons.password}
                  </div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Create a secure password"
                    className="w-full pl-10 pr-3 py-3 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#68071A] focus:ring-2 focus:ring-[#68071A]/20 outline-none transition-all duration-200 bg-white/80"
                    onChange={handleChange}
                    value={formData.password}
                  />
                </div>
              </div>

              {/* Age & Gender */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="relative">
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">Age</label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                      {fieldIcons.age}
                    </div>
                    <input
                      type="number"
                      name="age"
                      placeholder="Age"
                      className="w-full pl-10 pr-3 py-3 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#68071A] focus:ring-2 focus:ring-[#68071A]/20 outline-none transition-all duration-200 bg-white/80"
                      onChange={handleChange}
                      value={formData.age || ""}
                      min="1"
                      max="120"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">Gender</label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                      {fieldIcons.gender}
                    </div>
                    <select
                      name="gender"
                      className="w-full pl-10 pr-3 py-3 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-gray-200 focus:border-[#68071A] focus:ring-2 focus:ring-[#68071A]/20 outline-none transition-all duration-200 bg-white/80 appearance-none"
                      onChange={handleChange}
                      value={formData.gender}
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <ChevronRight size={16} className="text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleNavigation(2)}
              className="w-full bg-gradient-to-r from-[#68071A] to-[#920C2A] text-white font-bold py-3 sm:py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 mt-4 text-sm sm:text-base"
            >
              <span>Continue</span>
              <ChevronRight size={18} className="sm:w-5 sm:h-5" />
            </button>
          </div>
        )}

        {/* Step 2: Sports Selection */}
        {step === "2" && (
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#68071A] to-[#920C2A] bg-clip-text text-transparent mb-1 sm:mb-2">
                Sports Selection
              </h2>
              <p className="text-xs sm:text-sm text-gray-600">Choose your favorite sports</p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {/* Sports Selection */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                  Select Sports {formData.sports.length > 0 && `(${formData.sports.length})`}
                </label>
                <div className="bg-gray-50 rounded-xl p-1 border-2 border-gray-200">
                  <select
                    multiple
                    name="sports"
                    value={formData.sports.map(String)}
                    onChange={handleChange}
                    className="w-full p-2 sm:p-3 text-sm sm:text-base rounded-lg outline-none bg-transparent min-h-[100px] sm:min-h-[120px] max-h-48 overflow-y-auto"
                    size={4}
                  >
                    {sportsOptions.map((sport) => (
                      <option 
                        key={sport.id} 
                        value={sport.id}
                        className="p-2 m-1 rounded-lg hover:bg-[#68071A] hover:text-white transition-colors cursor-pointer"
                      >
                        {sport.name}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-xs text-gray-500 mt-2 px-1">
                  Tap to select multiple sports
                </p>
                {loading && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#68071A] mt-2 px-1">
                    <Loader2 size={14} className="animate-spin" />
                    Loading sports...
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4 pt-4">
              <button
                onClick={() => handleNavigation(1)}
                className="flex-1 bg-gray-500 text-white font-bold py-3 sm:py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base"
              >
                <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
                <span>Back</span>
              </button>
              <button
                onClick={() => handleNavigation(3)}
                className="flex-1 bg-gradient-to-r from-[#68071A] to-[#920C2A] text-white font-bold py-3 sm:py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base"
              >
                <span>Review</span>
                <ChevronRight size={16} className="sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Submit */}
        {step === "3" && (
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#68071A] to-[#920C2A] bg-clip-text text-transparent mb-1 sm:mb-2">
                Review & Submit
              </h2>
              <p className="text-xs sm:text-sm text-gray-600">Review your information before submitting</p>
            </div>

            <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-4 space-y-3 sm:space-y-4 border-2 border-gray-200 max-h-96 overflow-y-auto">
              {Object.entries(formData).map(([key, val]) => (
                <div key={key} className="flex flex-col sm:flex-row sm:justify-between sm:items-start border-b border-gray-200 pb-3 last:border-b-0 gap-1">
                  <span className="font-semibold text-gray-700 text-xs sm:text-sm capitalize flex-shrink-0">
                    {key === "prenom" ? "First Name" : 
                     key === "nom" ? "Last Name" : 
                     key === "sports" ? "Sports" : key}:
                  </span>
                  <span className="text-gray-900 text-right font-medium text-xs sm:text-sm break-words sm:break-normal sm:text-right sm:max-w-[60%]">
                    {Array.isArray(val) 
                      ? val.length > 0 
                        ? val.map(id => {
                            const items = sportsOptions;
                            const item = items.find(item => item.id === id);
                            return item?.name || id;
                          }).join(", ")
                        : "None selected"
                      : val || "Not provided"
                    }
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 sm:gap-4 pt-4">
              <button
                onClick={() => handleNavigation(2)}
                className="flex-1 bg-gray-500 text-white font-bold py-3 sm:py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base"
              >
                <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
                <span>Back</span>
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitLoading}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-3 sm:py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base"
              >
                {submitLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin sm:w-5 sm:h-5" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} className="sm:w-5 sm:h-5" />
                    <span>Submit</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}