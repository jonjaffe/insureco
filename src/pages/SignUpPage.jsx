import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TextInput,
  Select,
  SelectItem,
  NumberInput,
  Button,
  DatePicker,
  DatePickerInput,
} from '@carbon/react';
import { ArrowLeft, ArrowRight, Close } from '@carbon/icons-react';
import StepBreadcrumb from '../components/StepBreadcrumb';
import './SignUpPage.scss';

// ─── Steps definition ────────────────────────────────────────────────────────
const STEPS = [
  { label: 'Insurance', key: 'insurance' },
  { label: 'Personal', key: 'personal' },
  { label: 'Address', key: 'address' },
  { label: 'Details', key: 'details' },
];

// ─── Insurance type tile ──────────────────────────────────────────────────────
function InsuranceTile({ value, selected, onSelect, icon, title, description }) {
  return (
    <button
      type="button"
      className={`signup-insurance-tile ${selected ? 'signup-insurance-tile--selected' : ''}`}
      onClick={() => onSelect(value)}
      aria-pressed={selected}
    >
      <span className="signup-insurance-tile__icons">{icon}</span>
      <div className="signup-insurance-tile__text">
        <span className="signup-insurance-tile__title">{title}</span>
        <span className="signup-insurance-tile__desc">{description}</span>
      </div>
    </button>
  );
}

// ─── Car SVG ─────────────────────────────────────────────────────────────────
const CarIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M27.5063 14.9437L20.2594 12.3375L17.2219 8.53125C16.9582 8.20912 16.6264 7.94952 16.2503 7.77118C15.8742 7.59285 15.4631 7.50023 15.0469 7.5H7.54688C7.08935 7.50236 6.63932 7.61631 6.2358 7.83196C5.83228 8.0476 5.48746 8.35844 5.23125 8.7375L2.69062 12.4875C2.16433 13.2587 1.88032 14.1695 1.875 15.1031V22.5C1.875 22.7486 1.97377 22.9871 2.14959 23.1629C2.3254 23.3387 2.56386 23.4375 2.8125 23.4375H4.81875C5.03464 24.2319 5.50594 24.9332 6.15993 25.4332C6.81393 25.9332 7.61428 26.2041 8.4375 26.2041C9.26072 26.2041 10.0611 25.9332 10.7151 25.4332C11.3691 24.9332 11.8404 24.2319 12.0562 23.4375H17.9437C18.1596 24.2319 18.6309 24.9332 19.2849 25.4332C19.9389 25.9332 20.7393 26.2041 21.5625 26.2041C22.3857 26.2041 23.1861 25.9332 23.8401 25.4332C24.4941 24.9332 24.9654 24.2319 25.1813 23.4375H27.1875C27.4361 23.4375 27.6746 23.3387 27.8504 23.1629C28.0262 22.9871 28.125 22.7486 28.125 22.5V15.825C28.1249 15.6323 28.0655 15.4444 27.9548 15.2867C27.844 15.129 27.6874 15.0093 27.5063 14.9437ZM8.4375 24.375C8.06666 24.375 7.70415 24.265 7.39581 24.059C7.08746 23.853 6.84714 23.5601 6.70523 23.2175C6.56331 22.8749 6.52618 22.4979 6.59853 22.1342C6.67087 21.7705 6.84945 21.4364 7.11167 21.1742C7.3739 20.912 7.70799 20.7334 8.07171 20.661C8.43542 20.5887 8.81242 20.6258 9.15503 20.7677C9.49764 20.9096 9.79048 21.15 9.99651 21.4583C10.2025 21.7666 10.3125 22.1292 10.3125 22.5C10.3125 22.9973 10.115 23.4742 9.76332 23.8258C9.41169 24.1775 8.93478 24.375 8.4375 24.375ZM21.5625 24.375C21.1917 24.375 20.8291 24.265 20.5208 24.059C20.2125 23.853 19.9721 23.5601 19.8302 23.2175C19.6883 22.8749 19.6512 22.4979 19.7235 22.1342C19.7959 21.7705 19.9745 21.4364 20.2367 21.1742C20.4989 20.912 20.833 20.7334 21.1967 20.661C21.5604 20.5887 21.9374 20.6258 22.28 20.7677C22.6226 20.9096 22.9155 21.15 23.1215 21.4583C23.3275 21.7666 23.4375 22.1292 23.4375 22.5C23.4375 22.9973 23.24 23.4742 22.8883 23.8258C22.5367 24.1775 22.0598 24.375 21.5625 24.375ZM26.25 21.5625H25.1813C24.9654 20.7681 24.4941 20.0668 23.8401 19.5668C23.1861 19.0668 22.3857 18.7959 21.5625 18.7959C20.7393 18.7959 19.9389 19.0668 19.2849 19.5668C18.6309 20.0668 18.1596 20.7681 17.9437 21.5625H12.0562C11.8404 20.7681 11.3691 20.0668 10.7151 19.5668C10.0611 19.0668 9.26072 18.7959 8.4375 18.7959C7.61428 18.7959 6.81393 19.0668 6.15993 19.5668C5.50594 20.0668 5.03464 20.7681 4.81875 21.5625H3.75V15.1031C3.74964 14.538 3.91952 13.9859 4.2375 13.5188L6.77812 9.76875C6.86622 9.64498 6.98307 9.54448 7.11862 9.47589C7.25417 9.4073 7.40435 9.37268 7.55625 9.375H15.0562C15.194 9.37478 15.3301 9.4049 15.4548 9.46323C15.5796 9.52157 15.69 9.60667 15.7781 9.7125L18.9656 13.7156C19.0756 13.8489 19.2175 13.9521 19.3781 14.0156L26.25 16.4813V21.5625Z" fill="currentColor"/>
  </svg>
);

// ─── Home SVG ─────────────────────────────────────────────────────────────────
const HomeIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M15.574 2.07551C15.4076 1.94565 15.2026 1.87512 14.9915 1.87512C14.7804 1.87512 14.5754 1.94565 14.409 2.07551L0.9375 12.5808L2.10253 14.0542L3.75 12.7697V24.3751C3.75102 24.872 3.94889 25.3484 4.3003 25.6998C4.65171 26.0512 5.12803 26.249 5.625 26.2501H24.375C24.872 26.2491 25.3484 26.0513 25.6998 25.6999C26.0512 25.3484 26.2491 24.8721 26.25 24.3751V12.7782L27.8975 14.0626L29.0625 12.589L15.574 2.07551ZM16.875 24.3751H13.125V16.8751H16.875V24.3751ZM18.75 24.3751V16.8751C18.7494 16.378 18.5517 15.9014 18.2002 15.5499C17.8487 15.1984 17.3721 15.0006 16.875 15.0001H13.125C12.6279 15.0006 12.1512 15.1983 11.7997 15.5498C11.4482 15.9013 11.2505 16.3779 11.25 16.8751V24.3751H5.625V11.3077L15 4.0046L24.375 11.3176V24.3751H18.75Z" fill="currentColor"/>
  </svg>
);

// ─── Warning icon SVG ─────────────────────────────────────────────────────────
const WarningIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g clipPath="url(#clip-warn)">
      <path d="M8.125 5.647V8.784M8.125 10.667H8.131M14.4 8C14.4 11.465 11.59 14.275 8.125 14.275C4.66 14.275 1.85 11.465 1.85 8C1.85 4.535 4.66 1.725 8.125 1.725C11.59 1.725 14.4 4.535 14.4 8Z" stroke="#946C00" strokeWidth="1.88" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <defs>
      <clipPath id="clip-warn"><rect width="16" height="16" fill="white"/></clipPath>
    </defs>
  </svg>
);

// ─── US States ────────────────────────────────────────────────────────────────
const US_STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut',
  'Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa',
  'Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan',
  'Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire',
  'New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio',
  'Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota',
  'Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia',
  'Wisconsin','Wyoming',
];

// Generate year options for car (1980–current year)
const currentYear = new Date().getFullYear();
const carYears = Array.from({ length: currentYear - 1979 }, (_, i) => currentYear - i);
// Generate year options for home built (1800–current year)
const homeYears = Array.from({ length: currentYear - 1799 }, (_, i) => currentYear - i);

// ─── Main page ─────────────────────────────────────────────────────────────────
export default function SignUpPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [warningVisible, setWarningVisible] = useState(true);

  // Form state
  const [insuranceType, setInsuranceType] = useState('');
  const [personalInfo, setPersonalInfo] = useState({
    firstName: '', lastName: '', email: '', phone: '', altPhone: '', dob: '',
  });
  const [address, setAddress] = useState({
    street: '', city: '', state: '', zip: '',
  });
  const [carDetails, setCarDetails] = useState({
    make: '', model: '', year: '', mileage: 1000, milesPerYear: 1000, vin: '',
  });
  const [homeDetails, setHomeDetails] = useState({
    homeType: '', yearBuilt: '', squareFeet: 1000, estimatedValue: 1000,
  });

  // Determine which "detail" steps to show based on insurance type
  const showCarStep = insuranceType === 'car' || insuranceType === 'both';
  const showHomeStep = insuranceType === 'home' || insuranceType === 'both';

  // Build dynamic step list
  const dynamicSteps = [
    { label: 'Insurance', key: 'insurance' },
    { label: 'Personal', key: 'personal' },
    { label: 'Address', key: 'address' },
    ...(showCarStep ? [{ label: 'Car Details', key: 'car' }] : []),
    ...(showHomeStep ? [{ label: 'Home Details', key: 'home' }] : []),
  ];

  // Use fixed 4-step breadcrumb for display purposes
  const breadcrumbSteps = STEPS;

  const totalSteps = dynamicSteps.length;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(s => s + 1);
    } else {
      // Final step submit — navigate to dashboard or confirmation
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  };

  const handleCancel = () => navigate('/');

  // Map dynamic step index to breadcrumb index (capped at 3 for display)
  const breadcrumbIndex = Math.min(currentStep, breadcrumbSteps.length - 1);

  // ─── Render step content ─────────────────────────────────────────────────
  const renderStep = () => {
    const stepKey = dynamicSteps[currentStep]?.key;

    switch (stepKey) {
      case 'insurance':
        return <StepInsuranceType value={insuranceType} onChange={setInsuranceType} />;
      case 'personal':
        return <StepPersonalInfo values={personalInfo} onChange={setPersonalInfo} />;
      case 'address':
        return <StepAddress values={address} onChange={setAddress} />;
      case 'car':
        return (
          <StepCarDetails
            values={carDetails}
            onChange={setCarDetails}
            warningVisible={warningVisible}
            onDismissWarning={() => setWarningVisible(false)}
          />
        );
      case 'home':
        return <StepHomeDetails values={homeDetails} onChange={setHomeDetails} />;
      default:
        return null;
    }
  };

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="signup-page">
      <div className="signup-wrapper">
        {/* ── Hero header ── */}
        <div className="signup-hero">
          <h1 className="signup-hero__title">Sign Up for InsureCo</h1>
          <p className="signup-hero__subtitle">
            Get started with your insurance coverage in just a few steps
          </p>
        </div>

        {/* ── Progress breadcrumb ── */}
        <div className="signup-progress">
          <StepBreadcrumb steps={dynamicSteps} currentIndex={currentStep} />
        </div>

        {/* ── Form body ── */}
        <div className="signup-form-body">
          {renderStep()}

          {/* ── Actions ── */}
          <div className="signup-actions">
            {!isFirstStep && (
              <Button
                kind="tertiary"
                renderIcon={Close}
                onClick={handleCancel}
                className="signup-btn-cancel"
              >
                Cancel
              </Button>
            )}
            {!isFirstStep && (
              <Button
                kind="secondary"
                renderIcon={ArrowLeft}
                onClick={handleBack}
                className="signup-btn-back"
              >
                Back
              </Button>
            )}
            <Button
              kind="primary"
              renderIcon={ArrowRight}
              onClick={handleNext}
              className="signup-btn-next"
            >
              {isLastStep ? 'Submit' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Step: Insurance Type ─────────────────────────────────────────────────────
function StepInsuranceType({ value, onChange }) {
  return (
    <div className="signup-step">
      <div className="signup-step__header">
        <h2 className="signup-step__title">What Will You Insure</h2>
        <p className="signup-step__desc">Which insurance coverage are you looking for</p>
      </div>

      <div className="signup-insurance-tiles">
        <InsuranceTile
          value="car"
          selected={value === 'car'}
          onSelect={onChange}
          icon={<CarIcon />}
          title="Car Insurance"
          description="Get comprehensive coverage for your vehicle"
        />
        <InsuranceTile
          value="home"
          selected={value === 'home'}
          onSelect={onChange}
          icon={<HomeIcon />}
          title="Home Insurance"
          description="Protect your most important asset for your family"
        />
        <InsuranceTile
          value="both"
          selected={value === 'both'}
          onSelect={onChange}
          icon={<><CarIcon /><HomeIcon /></>}
          title="Both Home and Car"
          description="Insure both and get bundle savings"
        />
      </div>
    </div>
  );
}

// ─── Step: Personal Information ───────────────────────────────────────────────
function StepPersonalInfo({ values, onChange }) {
  const set = (field) => (e) => onChange(prev => ({ ...prev, [field]: e.target.value }));
  return (
    <div className="signup-step">
      <div className="signup-step__header">
        <h2 className="signup-step__title">Personal Information</h2>
        <p className="signup-step__desc">Let's start with some basic information about you.</p>
      </div>

      <div className="signup-fields">
        <TextInput
          id="firstName"
          labelText="First Name"
          placeholder="Enter your first name"
          value={values.firstName}
          onChange={set('firstName')}
          size="lg"
        />
        <TextInput
          id="lastName"
          labelText="Last Name"
          placeholder="Enter your last name"
          value={values.lastName}
          onChange={set('lastName')}
          size="lg"
        />
        <TextInput
          id="email"
          labelText="Email Address"
          placeholder="your.email@example.com"
          type="email"
          value={values.email}
          onChange={set('email')}
          size="lg"
        />
        <TextInput
          id="phone"
          labelText="Phone Number"
          placeholder="(555) 123-4567"
          type="tel"
          value={values.phone}
          onChange={set('phone')}
          size="lg"
        />
        <TextInput
          id="altPhone"
          labelText="Phone Number"
          placeholder="(555) 123-4567"
          type="tel"
          value={values.altPhone}
          onChange={set('altPhone')}
          size="lg"
        />
        <DatePicker datePickerType="single" dateFormat="m/d/Y">
          <DatePickerInput
            id="dob"
            labelText="Date of Birth"
            placeholder="mm/dd/yyyy"
            size="lg"
          />
        </DatePicker>
      </div>
    </div>
  );
}

// ─── Step: Address ────────────────────────────────────────────────────────────
function StepAddress({ values, onChange }) {
  const set = (field) => (e) => onChange(prev => ({ ...prev, [field]: e.target.value }));
  return (
    <div className="signup-step">
      <div className="signup-step__header">
        <h2 className="signup-step__title">Your Address</h2>
        <p className="signup-step__desc">Let us know where you live</p>
      </div>

      <div className="signup-fields">
        <TextInput
          id="street"
          labelText="Street Address"
          placeholder="123 Main Street"
          value={values.street}
          onChange={set('street')}
          size="lg"
        />
        <TextInput
          id="city"
          labelText="City"
          placeholder="Your city"
          value={values.city}
          onChange={set('city')}
          size="lg"
        />
        <Select
          id="state"
          labelText="State"
          value={values.state}
          onChange={set('state')}
          size="lg"
        >
          <SelectItem value="" text="" />
          {US_STATES.map(s => (
            <SelectItem key={s} value={s} text={s} />
          ))}
        </Select>
        <TextInput
          id="zip"
          labelText="Zip"
          placeholder="(555) 123-4567"
          value={values.zip}
          onChange={set('zip')}
          size="lg"
        />
      </div>
    </div>
  );
}

// ─── Step: Car Details ────────────────────────────────────────────────────────
function StepCarDetails({ values, onChange, warningVisible, onDismissWarning }) {
  const set = (field) => (e) =>
    onChange(prev => ({ ...prev, [field]: e.target ? e.target.value : e }));
  const setNum = (field) => (_, { value } = {}) =>
    onChange(prev => ({ ...prev, [field]: value ?? _ }));

  return (
    <div className="signup-step">
      {warningVisible && (
        <div className="signup-warning-banner" role="alert">
          <span className="signup-warning-banner__icon"><WarningIcon /></span>
          <span className="signup-warning-banner__msg">This is a warning message</span>
          <button
            type="button"
            className="signup-warning-banner__dismiss"
            onClick={onDismissWarning}
            aria-label="Dismiss warning"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="signup-step__header">
        <h2 className="signup-step__title">Car Details</h2>
        <p className="signup-step__desc">Tell us about your car</p>
      </div>

      <div className="signup-fields">
        <TextInput
          id="make"
          labelText="Make"
          placeholder="e.g. Toyota, Ford"
          value={values.make}
          onChange={set('make')}
          size="lg"
        />
        <TextInput
          id="model"
          labelText="Model"
          placeholder="e.g. Corolla, Bronco"
          value={values.model}
          onChange={set('model')}
          size="lg"
        />
        <Select
          id="carYear"
          labelText="Year"
          value={values.year}
          onChange={set('year')}
          size="lg"
        >
          <SelectItem value="" text="" />
          {carYears.map(y => (
            <SelectItem key={y} value={String(y)} text={String(y)} />
          ))}
        </Select>
        <NumberInput
          id="mileage"
          label="Mileage"
          value={values.mileage}
          min={0}
          step={1000}
          onChange={setNum('mileage')}
          size="lg"
        />
        <NumberInput
          id="milesPerYear"
          label="Miles driven per year"
          value={values.milesPerYear}
          min={0}
          step={1000}
          onChange={setNum('milesPerYear')}
          size="lg"
        />
        <TextInput
          id="vin"
          labelText="VIN (optional)"
          placeholder=""
          helperText="17 digits"
          value={values.vin}
          onChange={set('vin')}
          size="lg"
        />
      </div>
    </div>
  );
}

// ─── Step: Home Details ───────────────────────────────────────────────────────
function StepHomeDetails({ values, onChange }) {
  const set = (field) => (e) =>
    onChange(prev => ({ ...prev, [field]: e.target.value }));
  const setNum = (field) => (_, { value } = {}) =>
    onChange(prev => ({ ...prev, [field]: value ?? _ }));

  return (
    <div className="signup-step">
      <div className="signup-step__header">
        <h2 className="signup-step__title">Property Details</h2>
        <p className="signup-step__desc">Tell us about your home</p>
      </div>

      <div className="signup-fields">
        <Select
          id="homeType"
          labelText="Home Type"
          value={values.homeType}
          onChange={set('homeType')}
          size="lg"
        >
          <SelectItem value="" text="" />
          <SelectItem value="single-family" text="Single Family" />
          <SelectItem value="condo" text="Condo" />
          <SelectItem value="townhouse" text="Townhouse" />
          <SelectItem value="multi-family" text="Multi Family" />
          <SelectItem value="mobile" text="Mobile Home" />
        </Select>
        <Select
          id="yearBuilt"
          labelText="Year Built"
          value={values.yearBuilt}
          onChange={set('yearBuilt')}
          size="lg"
        >
          <SelectItem value="" text="" />
          {homeYears.map(y => (
            <SelectItem key={y} value={String(y)} text={String(y)} />
          ))}
        </Select>
        <NumberInput
          id="squareFeet"
          label="Square Feet"
          value={values.squareFeet}
          min={0}
          step={100}
          helperText="We'll confirm this more accurately later"
          onChange={setNum('squareFeet')}
          size="lg"
        />
        <NumberInput
          id="estimatedValue"
          label="Estimated Home Value"
          value={values.estimatedValue}
          min={0}
          step={10000}
          helperText="We'll confirm this more accurately later"
          onChange={setNum('estimatedValue')}
          size="lg"
        />
      </div>
    </div>
  );
}
