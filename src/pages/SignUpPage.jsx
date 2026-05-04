import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TextInput,
  NumberInput,
  Select,
  SelectItem,
  Button,
  DatePicker,
  DatePickerInput,
} from '@carbon/react';
import { ArrowRight, ArrowLeft, WarningAlt, Close } from '@carbon/icons-react';
import StepBreadcrumb from '../components/StepBreadcrumb';
import './SignUpPage.scss';

const CURRENT_YEAR = new Date().getFullYear();

const CAR_YEARS = Array.from({ length: CURRENT_YEAR - 1969 }, (_, i) => CURRENT_YEAR - i);

const HOME_YEARS = Array.from({ length: CURRENT_YEAR - 1799 }, (_, i) => CURRENT_YEAR - i);

const US_STATES = [
  { value: 'AL', label: 'Alabama' }, { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' }, { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' }, { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' }, { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' }, { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' }, { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' }, { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' }, { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' }, { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' }, { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' }, { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' }, { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' }, { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' }, { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' }, { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' }, { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' }, { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' }, { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' }, { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' }, { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' }, { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' }, { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' }, { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' }, { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' }, { value: 'WY', label: 'Wyoming' },
];

const HOME_TYPES = [
  'Single Family', 'Condo', 'Townhouse', 'Mobile Home', 'Multi-Family', 'Apartment',
];

const STEP_PERSONAL = 'personal';
const STEP_ADDRESS = 'address';
const STEP_COVERAGE = 'coverage';
const STEP_CAR = 'car';
const STEP_HOME = 'home';

const STEP_CONFIG = {
  [STEP_PERSONAL]: { label: 'Personal', description: 'Your info' },
  [STEP_ADDRESS]: { label: 'Address', description: 'Where you live' },
  [STEP_COVERAGE]: { label: 'Coverage', description: 'What to insure' },
  [STEP_CAR]: { label: 'Car Details', description: 'Vehicle info' },
  [STEP_HOME]: { label: 'Home Details', description: 'Property info' },
};

const CarIcon = () => (
  <svg className="signup-tile__icon" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M27.5063 14.9437L20.2594 12.3375L17.2219 8.53125C16.9582 8.20912 16.6264 7.94952 16.2503 7.77118C15.8742 7.59285 15.4631 7.50023 15.0469 7.5H7.54688C7.08935 7.50236 6.63932 7.61631 6.2358 7.83196C5.83228 8.0476 5.48746 8.35844 5.23125 8.7375L2.69062 12.4875C2.16433 13.2587 1.88032 14.1695 1.875 15.1031V22.5C1.875 22.7486 1.97377 22.9871 2.14959 23.1629C2.3254 23.3387 2.56386 23.4375 2.8125 23.4375H4.81875C5.03464 24.2319 5.50594 24.9332 6.15993 25.4332C6.81393 25.9332 7.61428 26.2041 8.4375 26.2041C9.26072 26.2041 10.0611 25.9332 10.7151 25.4332C11.3691 24.9332 11.8404 24.2319 12.0562 23.4375H17.9437C18.1596 24.2319 18.6309 24.9332 19.2849 25.4332C19.9389 25.9332 20.7393 26.2041 21.5625 26.2041C22.3857 26.2041 23.1861 25.9332 23.8401 25.4332C24.4941 24.9332 24.9654 24.2319 25.1813 23.4375H27.1875C27.4361 23.4375 27.6746 23.3387 27.8504 23.1629C28.0262 22.9871 28.125 22.7486 28.125 22.5V15.825C28.1249 15.6323 28.0655 15.4444 27.9548 15.2867C27.844 15.129 27.6874 15.0093 27.5063 14.9437ZM8.4375 24.375C8.06666 24.375 7.70415 24.265 7.39581 24.059C7.08746 23.853 6.84714 23.5601 6.70523 23.2175C6.56331 22.8749 6.52618 22.4979 6.59853 22.1342C6.67087 21.7705 6.84945 21.4364 7.11167 21.1742C7.3739 20.912 7.70799 20.7334 8.07171 20.661C8.43542 20.5887 8.81242 20.6258 9.15503 20.7677C9.49764 20.9096 9.79048 21.15 9.99651 21.4583C10.2025 21.7666 10.3125 22.1292 10.3125 22.5C10.3125 22.9973 10.115 23.4742 9.76332 23.8258C9.41169 24.1775 8.93478 24.375 8.4375 24.375ZM21.5625 24.375C21.1917 24.375 20.8291 24.265 20.5208 24.059C20.2125 23.853 19.9721 23.5601 19.8302 23.2175C19.6883 22.8749 19.6512 22.4979 19.7235 22.1342C19.7959 21.7705 19.9745 21.4364 20.2367 21.1742C20.4989 20.912 20.833 20.7334 21.1967 20.661C21.5604 20.5887 21.9374 20.6258 22.28 20.7677C22.6226 20.9096 22.9155 21.15 23.1215 21.4583C23.3275 21.7666 23.4375 22.1292 23.4375 22.5C23.4375 22.9973 23.24 23.4742 22.8883 23.8258C22.5367 24.1775 22.0598 24.375 21.5625 24.375ZM26.25 21.5625H25.1813C24.9654 20.7681 24.4941 20.0668 23.8401 19.5668C23.1861 19.0668 22.3857 18.7959 21.5625 18.7959C20.7393 18.7959 19.9389 19.0668 19.2849 19.5668C18.6309 20.0668 18.1596 20.7681 17.9437 21.5625H12.0562C11.8404 20.7681 11.3691 20.0668 10.7151 19.5668C10.0611 19.0668 9.26072 18.7959 8.4375 18.7959C7.61428 18.7959 6.81393 19.0668 6.15993 19.5668C5.50594 20.0668 5.03464 20.7681 4.81875 21.5625H3.75V15.1031C3.74964 14.538 3.91952 13.9859 4.2375 13.5188L6.77812 9.76875C6.86622 9.64498 6.98307 9.54448 7.11862 9.47589C7.25417 9.4073 7.40435 9.37268 7.55625 9.375H15.0562C15.194 9.37478 15.3301 9.4049 15.4548 9.46323C15.5796 9.52157 15.69 9.60667 15.7781 9.7125L18.9656 13.7156C19.0756 13.8489 19.2175 13.9521 19.3781 14.0156L26.25 16.4813V21.5625Z" fill="currentColor"/>
  </svg>
);

const HomeIcon = () => (
  <svg className="signup-tile__icon" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.574 2.07551C15.4076 1.94565 15.2026 1.87512 14.9915 1.87512C14.7804 1.87512 14.5754 1.94565 14.409 2.07551L0.9375 12.5808L2.10253 14.0542L3.75 12.7697V24.3751C3.75102 24.872 3.94889 25.3484 4.3003 25.6998C4.65171 26.0512 5.12803 26.249 5.625 26.2501H24.375C24.872 26.2491 25.3484 26.0513 25.6998 25.6999C26.0512 25.3484 26.2491 24.8721 26.25 24.3751V12.7782L27.8975 14.0626L29.0625 12.589L15.574 2.07551ZM16.875 24.3751H13.125V16.8751H16.875V24.3751ZM18.75 24.3751V16.8751C18.7494 16.378 18.5517 15.9014 18.2002 15.5499C17.8487 15.1984 17.3721 15.0006 16.875 15.0001H13.125C12.6279 15.0006 12.1512 15.1983 11.7997 15.5498C11.4482 15.9013 11.2505 16.3779 11.25 16.8751V24.3751H5.625V11.3077L15 4.0046L24.375 11.3176V24.3751H18.75Z" fill="currentColor"/>
  </svg>
);

export default function SignUpPage() {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [warningDismissed, setWarningDismissed] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    alternatePhone: '',
    dateOfBirth: '',
    streetAddress: '',
    city: '',
    state: '',
    zipCode: '',
    insuranceType: '',
    carMake: '',
    carModel: '',
    carYear: '',
    carMileage: 1000,
    carMilesPerYear: 1000,
    carVin: '',
    homeType: '',
    homeYearBuilt: '',
    homeSquareFeet: 1000,
    homeValue: 1000,
  });

  const getStepKeys = () => {
    const base = [STEP_PERSONAL, STEP_ADDRESS, STEP_COVERAGE];
    if (formData.insuranceType === 'car' || formData.insuranceType === 'both') {
      base.push(STEP_CAR);
    }
    if (formData.insuranceType === 'home' || formData.insuranceType === 'both') {
      base.push(STEP_HOME);
    }
    return base;
  };

  const stepKeys = getStepKeys();
  const totalSteps = stepKeys.length;
  const currentStepKey = stepKeys[currentStep];

  const breadcrumbSteps = stepKeys.map((key) => ({
    key,
    label: STEP_CONFIG[key].label,
    description: STEP_CONFIG[key].description,
  }));

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentStep]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;
  const showCancel = currentStepKey === STEP_CAR;

  const getStepTitle = () => {
    switch (currentStepKey) {
      case STEP_PERSONAL: return 'Personal Information';
      case STEP_ADDRESS: return 'Your Address';
      case STEP_COVERAGE: return 'What Will You Insure';
      case STEP_CAR: return 'Car Details';
      case STEP_HOME: return 'Property Details';
      default: return '';
    }
  };

  const getStepDescription = () => {
    switch (currentStepKey) {
      case STEP_PERSONAL: return "Let's start with some basic information about you.";
      case STEP_ADDRESS: return 'Let us know where you live';
      case STEP_COVERAGE: return 'Which insurance coverage are you looking for';
      case STEP_CAR: return 'Tell us about your car';
      case STEP_HOME: return 'Tell us about your home';
      default: return '';
    }
  };

  const renderPersonalInfo = () => (
    <div className="signup-fields">
      <TextInput
        id="firstName"
        labelText="First Name"
        placeholder="Enter your first name"
        value={formData.firstName}
        onChange={(e) => handleChange('firstName', e.target.value)}
        size="lg"
      />
      <TextInput
        id="lastName"
        labelText="Last Name"
        placeholder="Enter your last name"
        value={formData.lastName}
        onChange={(e) => handleChange('lastName', e.target.value)}
        size="lg"
      />
      <TextInput
        id="email"
        labelText="Email Address"
        placeholder="your.email@example.com"
        type="email"
        value={formData.email}
        onChange={(e) => handleChange('email', e.target.value)}
        size="lg"
      />
      <TextInput
        id="phone"
        labelText="Phone Number"
        placeholder="(555) 123-4567"
        type="tel"
        value={formData.phone}
        onChange={(e) => handleChange('phone', e.target.value)}
        size="lg"
      />
      <TextInput
        id="alternatePhone"
        labelText="Alternate Phone Number"
        placeholder="(555) 123-4567"
        type="tel"
        value={formData.alternatePhone}
        onChange={(e) => handleChange('alternatePhone', e.target.value)}
        size="lg"
      />
      <DatePicker
        datePickerType="single"
        dateFormat="m/d/Y"
        className="signup-date-picker"
        onChange={(dates) => {
          if (dates[0]) {
            const d = dates[0];
            handleChange('dateOfBirth', `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`);
          }
        }}
      >
        <DatePickerInput
          id="dateOfBirth"
          labelText="Date of Birth"
          placeholder="mm/dd/yyyy"
          size="lg"
        />
      </DatePicker>
    </div>
  );

  const renderAddress = () => (
    <div className="signup-fields">
      <TextInput
        id="streetAddress"
        labelText="Street Address"
        placeholder="123 Main Street"
        value={formData.streetAddress}
        onChange={(e) => handleChange('streetAddress', e.target.value)}
        size="lg"
      />
      <TextInput
        id="city"
        labelText="City"
        placeholder="Your city"
        value={formData.city}
        onChange={(e) => handleChange('city', e.target.value)}
        size="lg"
      />
      <Select
        id="state"
        labelText="State"
        value={formData.state}
        onChange={(e) => handleChange('state', e.target.value)}
        size="lg"
      >
        <SelectItem value="" text="" />
        {US_STATES.map((s) => (
          <SelectItem key={s.value} value={s.value} text={s.label} />
        ))}
      </Select>
      <TextInput
        id="zipCode"
        labelText="Zip"
        placeholder="Enter your zip code"
        value={formData.zipCode}
        onChange={(e) => handleChange('zipCode', e.target.value)}
        size="lg"
      />
    </div>
  );

  const renderCoverageType = () => (
    <div className="signup-coverage-tiles">
      <button
        type="button"
        className={`signup-tile ${formData.insuranceType === 'car' ? 'signup-tile--selected' : ''}`}
        onClick={() => handleChange('insuranceType', 'car')}
      >
        <div className="signup-tile__icons">
          <CarIcon />
        </div>
        <div className="signup-tile__content">
          <span className="signup-tile__title">Car Insurance</span>
          <span className="signup-tile__description">Get comprehensive coverage for your vehicle</span>
        </div>
      </button>

      <button
        type="button"
        className={`signup-tile ${formData.insuranceType === 'home' ? 'signup-tile--selected' : ''}`}
        onClick={() => handleChange('insuranceType', 'home')}
      >
        <div className="signup-tile__icons">
          <HomeIcon />
        </div>
        <div className="signup-tile__content">
          <span className="signup-tile__title">Home Insurance</span>
          <span className="signup-tile__description">Protect your most important asset for your family</span>
        </div>
      </button>

      <button
        type="button"
        className={`signup-tile ${formData.insuranceType === 'both' ? 'signup-tile--selected' : ''}`}
        onClick={() => handleChange('insuranceType', 'both')}
      >
        <div className="signup-tile__icons">
          <CarIcon />
          <HomeIcon />
        </div>
        <div className="signup-tile__content">
          <span className="signup-tile__title">Both Home and Car</span>
          <span className="signup-tile__description">Insure both and get bundle savings</span>
        </div>
      </button>
    </div>
  );

  const renderCarDetails = () => (
    <div className="signup-fields">
      <TextInput
        id="carMake"
        labelText="Make"
        placeholder="e.g. Toyota, Ford"
        value={formData.carMake}
        onChange={(e) => handleChange('carMake', e.target.value)}
        size="lg"
      />
      <TextInput
        id="carModel"
        labelText="Model"
        placeholder="e.g. Corolla, Bronco"
        value={formData.carModel}
        onChange={(e) => handleChange('carModel', e.target.value)}
        size="lg"
      />
      <Select
        id="carYear"
        labelText="Year"
        value={formData.carYear}
        onChange={(e) => handleChange('carYear', e.target.value)}
        size="lg"
      >
        <SelectItem value="" text="" />
        {CAR_YEARS.map((y) => (
          <SelectItem key={y} value={String(y)} text={String(y)} />
        ))}
      </Select>
      <NumberInput
        id="carMileage"
        label="Mileage"
        value={formData.carMileage}
        min={0}
        step={100}
        onChange={(e, { value }) => handleChange('carMileage', value)}
        size="lg"
      />
      <NumberInput
        id="carMilesPerYear"
        label="Miles driven per year"
        value={formData.carMilesPerYear}
        min={0}
        step={100}
        onChange={(e, { value }) => handleChange('carMilesPerYear', value)}
        size="lg"
      />
      <TextInput
        id="carVin"
        labelText="VIN (optional)"
        placeholder=""
        helperText="17 digits"
        value={formData.carVin}
        onChange={(e) => handleChange('carVin', e.target.value)}
        size="lg"
      />
    </div>
  );

  const renderHomeDetails = () => (
    <div className="signup-fields">
      <Select
        id="homeType"
        labelText="Home Type"
        value={formData.homeType}
        onChange={(e) => handleChange('homeType', e.target.value)}
        size="lg"
      >
        <SelectItem value="" text="" />
        {HOME_TYPES.map((t) => (
          <SelectItem key={t} value={t} text={t} />
        ))}
      </Select>
      <Select
        id="homeYearBuilt"
        labelText="Year Built"
        value={formData.homeYearBuilt}
        onChange={(e) => handleChange('homeYearBuilt', e.target.value)}
        size="lg"
      >
        <SelectItem value="" text="" />
        {HOME_YEARS.map((y) => (
          <SelectItem key={y} value={String(y)} text={String(y)} />
        ))}
      </Select>
      <NumberInput
        id="homeSquareFeet"
        label="Square Feet"
        value={formData.homeSquareFeet}
        min={0}
        step={50}
        helperText="We'll confirm this more accurately later"
        onChange={(e, { value }) => handleChange('homeSquareFeet', value)}
        size="lg"
      />
      <NumberInput
        id="homeValue"
        label="Estimated Home Value"
        value={formData.homeValue}
        min={0}
        step={1000}
        helperText="We'll confirm this more accurately later"
        onChange={(e, { value }) => handleChange('homeValue', value)}
        size="lg"
      />
    </div>
  );

  const renderStepContent = () => {
    switch (currentStepKey) {
      case STEP_PERSONAL: return renderPersonalInfo();
      case STEP_ADDRESS: return renderAddress();
      case STEP_COVERAGE: return renderCoverageType();
      case STEP_CAR: return renderCarDetails();
      case STEP_HOME: return renderHomeDetails();
      default: return null;
    }
  };

  return (
    <div className="signup-page" ref={containerRef}>
      <div className="signup-container">

        {/* Top section: header + progress */}
        <div className="signup-top-section">
          <div className="signup-header">
            <h1 className="signup-header__title">Sign Up for InsureCo</h1>
            <p className="signup-header__subtitle">
              Get started with your insurance coverage in just a few steps
            </p>
          </div>

          <div className="signup-progress-card">
            <StepBreadcrumb steps={breadcrumbSteps} currentIndex={currentStep} />
          </div>
        </div>

        {/* Warning banner for Car Details */}
        {currentStepKey === STEP_CAR && !warningDismissed && (
          <div className="signup-warning-banner" role="alert">
            <div className="signup-warning-banner__content">
              <WarningAlt size={16} className="signup-warning-banner__icon" />
              <span className="signup-warning-banner__message">
                Please double-check your car details for accuracy
              </span>
            </div>
            <button
              type="button"
              className="signup-warning-banner__dismiss"
              onClick={() => setWarningDismissed(true)}
              aria-label="Dismiss warning"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Form card */}
        <div className="signup-form-card">
          <div className="signup-form-section">
            {/* Section header */}
            <div className="signup-section-header">
              <h2 className="signup-section-title">{getStepTitle()}</h2>
            </div>
            <p className="signup-section-description">{getStepDescription()}</p>

            {/* Step fields */}
            {renderStepContent()}
          </div>

          {/* Footer buttons */}
          <div className="signup-form-footer">
            {showCancel && (
              <Button
                kind="tertiary"
                size="lg"
                onClick={handleCancel}
              >
                Cancel
              </Button>
            )}
            {!isFirstStep && (
              <Button
                kind="secondary"
                size="lg"
                renderIcon={ArrowLeft}
                onClick={handleBack}
              >
                Back
              </Button>
            )}
            <Button
              kind="primary"
              size="lg"
              renderIcon={ArrowRight}
              onClick={handleNext}
            >
              {isLastStep ? 'Complete Sign Up' : 'Next'}
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
