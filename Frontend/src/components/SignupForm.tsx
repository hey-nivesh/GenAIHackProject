"use client";
import React, { useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { cn } from "@/lib/utils";
import { IconBrandGithub, IconBrandGoogle } from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export function SignupForm() {
  const { register, googleLogin, isLoading } = useAuth();
  const navigate = useNavigate();
  
  const [userType, setUserType] = useState<string>("");
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "",
    // Job Seeker fields
    jobTitle: "",
    experienceLevel: "",
    location: "",
    salaryMin: "",
    salaryMax: "",
    // Employer fields
    companyName: "",
    position: "",
    companySize: "",
    industry: "",
    // Legal
    termsAccepted: false,
    privacyAccepted: false,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // Prepare user data for registration
      const userData = {
        full_name: formData.fullName,
        email: formData.email,
        password: formData.password,
        confirm_password: formData.confirmPassword,
        user_type: formData.userType as 'Job Seeker' | 'Employer' | 'Both',
        // Job Seeker specific fields
        ...(formData.userType === 'Job Seeker' || formData.userType === 'Both') && {
          job_title: formData.jobTitle,
          experience_level: formData.experienceLevel,
          location: formData.location,
          salary_range: `${formData.salaryMin}-${formData.salaryMax}`,
        },
        // Employer specific fields
        ...(formData.userType === 'Employer' || formData.userType === 'Both') && {
          company_name: formData.companyName,
          position: formData.position,
          company_size: formData.companySize,
          industry: formData.industry,
        },
      };

      await register(userData);
      navigate("/dashboard");
    } catch (error) {
      // Error is already handled in the auth context
      console.error("Registration error:", error);
    }
  };

  const canProceedToStep2 = () => {
    return formData.fullName && formData.email && formData.password && 
           formData.confirmPassword && formData.userType && 
           formData.password === formData.confirmPassword && 
           formData.password.length >= 8;
  };

  const canProceedToStep3 = () => {
    if (formData.userType === "Job Seeker") {
      return formData.jobTitle && formData.experienceLevel && formData.location;
    } else if (formData.userType === "Employer") {
      return formData.companyName && formData.position && formData.companySize && formData.industry;
    } else if (formData.userType === "Both") {
      return formData.jobTitle && formData.experienceLevel && formData.location &&
             formData.companyName && formData.position && formData.companySize && formData.industry;
    }
    return false;
  };

  const canSubmit = () => {
    return formData.termsAccepted && formData.privacyAccepted;
  };

  return (
    <div className="shadow-input mx-auto w-full max-w-2xl rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-2">
        Create Your Account
      </h2>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-8">
        Join ZenithWork and unlock your career potential
      </p>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-4">
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
            step >= 1 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
          )}>
            1
          </div>
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
            step >= 2 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
          )}>
            2
          </div>
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
            step >= 3 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
          )}>
            3
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Basic Information */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200">
              Step 1: Basic Information
            </h3>
            
            <LabelInputContainer>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input 
                id="fullName" 
                placeholder="Enter your full name" 
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                required
              />
            </LabelInputContainer>

            <LabelInputContainer>
              <Label htmlFor="email">Email Address *</Label>
              <Input 
                id="email" 
                placeholder="Enter your email address" 
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
              />
            </LabelInputContainer>

            <LabelInputContainer>
              <Label htmlFor="password">Password *</Label>
              <Input 
                id="password" 
                placeholder="Minimum 8 characters" 
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                minLength={8}
                required
              />
            </LabelInputContainer>

            <LabelInputContainer>
              <Label htmlFor="confirmPassword">Confirm Password *</Label>
              <Input 
                id="confirmPassword" 
                placeholder="Confirm your password" 
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                required
              />
            </LabelInputContainer>

            <LabelInputContainer>
              <Label htmlFor="userType">User Type *</Label>
              <Select value={formData.userType} onValueChange={(value) => handleInputChange("userType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your user type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Job Seeker">Job Seeker</SelectItem>
                  <SelectItem value="Employer">Employer</SelectItem>
                  <SelectItem value="Both">Both</SelectItem>
                </SelectContent>
              </Select>
            </LabelInputContainer>

            <Button 
              type="button"
              onClick={() => setStep(2)}
              disabled={!canProceedToStep2()}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Continue to Step 2
            </Button>
          </div>
        )}

        {/* Step 2: Role-Specific Information */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200">
              Step 2: Role-Specific Information
            </h3>

            {formData.userType === "Job Seeker" && (
              <div className="space-y-4">
                <LabelInputContainer>
                  <Label htmlFor="jobTitle">Job Title/Role *</Label>
                  <Input 
                    id="jobTitle" 
                    placeholder="e.g., Software Engineer" 
                    type="text"
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                    required
                  />
                </LabelInputContainer>

                <LabelInputContainer>
                  <Label htmlFor="experienceLevel">Experience Level *</Label>
                  <Select value={formData.experienceLevel} onValueChange={(value) => handleInputChange("experienceLevel", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Entry">Entry Level</SelectItem>
                      <SelectItem value="Mid">Mid Level</SelectItem>
                      <SelectItem value="Senior">Senior Level</SelectItem>
                      <SelectItem value="Executive">Executive Level</SelectItem>
                    </SelectContent>
                  </Select>
                </LabelInputContainer>

                <LabelInputContainer>
                  <Label htmlFor="location">Location *</Label>
                  <Input 
                    id="location" 
                    placeholder="City, Country" 
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    required
                  />
                </LabelInputContainer>

                <div className="grid grid-cols-2 gap-4">
                  <LabelInputContainer>
                    <Label htmlFor="salaryMin">Salary Range (Min) *</Label>
                    <Input 
                      id="salaryMin" 
                      placeholder="Min salary" 
                      type="number"
                      value={formData.salaryMin}
                      onChange={(e) => handleInputChange("salaryMin", e.target.value)}
                      required
                    />
                  </LabelInputContainer>
                  <LabelInputContainer>
                    <Label htmlFor="salaryMax">Salary Range (Max) *</Label>
                    <Input 
                      id="salaryMax" 
                      placeholder="Max salary" 
                      type="number"
                      value={formData.salaryMax}
                      onChange={(e) => handleInputChange("salaryMax", e.target.value)}
                      required
                    />
                  </LabelInputContainer>
                </div>
              </div>
            )}

            {formData.userType === "Employer" && (
              <div className="space-y-4">
                <LabelInputContainer>
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input 
                    id="companyName" 
                    placeholder="Enter company name" 
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    required
                  />
                </LabelInputContainer>

                <LabelInputContainer>
                  <Label htmlFor="position">Your Position *</Label>
                  <Input 
                    id="position" 
                    placeholder="e.g., HR Manager, CEO" 
                    type="text"
                    value={formData.position}
                    onChange={(e) => handleInputChange("position", e.target.value)}
                    required
                  />
                </LabelInputContainer>

                <LabelInputContainer>
                  <Label htmlFor="companySize">Company Size *</Label>
                  <Select value={formData.companySize} onValueChange={(value) => handleInputChange("companySize", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select company size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 employees</SelectItem>
                      <SelectItem value="11-50">11-50 employees</SelectItem>
                      <SelectItem value="51-200">51-200 employees</SelectItem>
                      <SelectItem value="200+">200+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </LabelInputContainer>

                <LabelInputContainer>
                  <Label htmlFor="industry">Industry *</Label>
                  <Select value={formData.industry} onValueChange={(value) => handleInputChange("industry", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Tech">Technology</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Healthcare">Healthcare</SelectItem>
                      <SelectItem value="Education">Education</SelectItem>
                      <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="Retail">Retail</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </LabelInputContainer>
              </div>
            )}

            {formData.userType === "Both" && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-neutral-800 dark:text-neutral-200 mb-4">Job Seeker Information</h4>
                  <div className="space-y-4">
                    <LabelInputContainer>
                      <Label htmlFor="jobTitle">Job Title/Role *</Label>
                      <Input 
                        id="jobTitle" 
                        placeholder="e.g., Software Engineer" 
                        type="text"
                        value={formData.jobTitle}
                        onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                        required
                      />
                    </LabelInputContainer>

                    <LabelInputContainer>
                      <Label htmlFor="experienceLevel">Experience Level *</Label>
                      <Select value={formData.experienceLevel} onValueChange={(value) => handleInputChange("experienceLevel", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Entry">Entry Level</SelectItem>
                          <SelectItem value="Mid">Mid Level</SelectItem>
                          <SelectItem value="Senior">Senior Level</SelectItem>
                          <SelectItem value="Executive">Executive Level</SelectItem>
                        </SelectContent>
                      </Select>
                    </LabelInputContainer>

                    <LabelInputContainer>
                      <Label htmlFor="location">Location *</Label>
                      <Input 
                        id="location" 
                        placeholder="City, Country" 
                        type="text"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        required
                      />
                    </LabelInputContainer>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-neutral-800 dark:text-neutral-200 mb-4">Employer Information</h4>
                  <div className="space-y-4">
                    <LabelInputContainer>
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input 
                        id="companyName" 
                        placeholder="Enter company name" 
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange("companyName", e.target.value)}
                        required
                      />
                    </LabelInputContainer>

                    <LabelInputContainer>
                      <Label htmlFor="position">Your Position *</Label>
                      <Input 
                        id="position" 
                        placeholder="e.g., HR Manager, CEO" 
                        type="text"
                        value={formData.position}
                        onChange={(e) => handleInputChange("position", e.target.value)}
                        required
                      />
                    </LabelInputContainer>

                    <LabelInputContainer>
                      <Label htmlFor="companySize">Company Size *</Label>
                      <Select value={formData.companySize} onValueChange={(value) => handleInputChange("companySize", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select company size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-10">1-10 employees</SelectItem>
                          <SelectItem value="11-50">11-50 employees</SelectItem>
                          <SelectItem value="51-200">51-200 employees</SelectItem>
                          <SelectItem value="200+">200+ employees</SelectItem>
                        </SelectContent>
                      </Select>
                    </LabelInputContainer>

                    <LabelInputContainer>
                      <Label htmlFor="industry">Industry *</Label>
                      <Select value={formData.industry} onValueChange={(value) => handleInputChange("industry", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Tech">Technology</SelectItem>
                          <SelectItem value="Finance">Finance</SelectItem>
                          <SelectItem value="Healthcare">Healthcare</SelectItem>
                          <SelectItem value="Education">Education</SelectItem>
                          <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="Retail">Retail</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </LabelInputContainer>
                  </div>
                </div>
              </div>
            )}

            <div className="flex space-x-4">
              <Button 
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button 
                type="button"
                onClick={() => setStep(3)}
                disabled={!canProceedToStep3()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Continue to Step 3
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Legal */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200">
              Step 3: Legal Agreements
            </h3>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="terms" 
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) => handleInputChange("termsAccepted", checked as boolean)}
                  required
                />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the <a href="#" className="text-blue-600 hover:underline">Terms & Conditions</a> *
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="privacy" 
                  checked={formData.privacyAccepted}
                  onCheckedChange={(checked) => handleInputChange("privacyAccepted", checked as boolean)}
                  required
                />
                <Label htmlFor="privacy" className="text-sm">
                  I agree to the <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a> *
                </Label>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button 
                type="button"
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1"
              >
                Back
              </Button>
              <Button 
                type="submit"
                disabled={!canSubmit() || isLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </div>
          </div>
        )}
      </form>

      <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

      <div className="flex flex-col space-y-4">
        <button
          className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]"
          type="button"
        >
          <IconBrandGithub className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
          <span className="text-sm text-neutral-700 dark:text-neutral-300">
            Continue with GitHub
          </span>
          <BottomGradient />
        </button>
        <button
          className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]"
          type="button"
          onClick={async () => {
            try {
              // @ts-ignore - Google is loaded from script
              if (window.google) {
                // @ts-ignore
                const token = await window.google.accounts.oauth2.initTokenClient({
                  client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
                  scope: 'email profile',
                }).requestAccessToken();
                
                if (token) {
                  await googleLogin(token);
                  navigate("/dashboard");
                }
              } else {
                console.error('Google OAuth not loaded');
              }
            } catch (error) {
              console.error('Google login error:', error);
            }
          }}
          disabled={isLoading}
        >
          <IconBrandGoogle className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
          <span className="text-sm text-neutral-700 dark:text-neutral-300">
            {isLoading ? "Loading..." : "Continue with Google"}
          </span>
          <BottomGradient />
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-300">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 hover:underline">
          Sign in here
        </Link>
      </p>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
}; 