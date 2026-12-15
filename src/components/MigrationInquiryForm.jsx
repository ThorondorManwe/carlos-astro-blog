import { useEffect, useId, useState } from "react";

const initialValues = {
  name: "",
  email: "",
  webflowUrl: "",
  sizeEstimate: "",
  preferredPackage: "",
  hosting: "",
  wpInstalled: "",
  design: "",
  customFeatures: "",
  seo: "",
  dns: "",
  access: "",
  additional: "",
};

const VALID_PACKAGES = new Set([
  "essential",
  "professional",
  "advanced",
  "custom",
  "not-sure",
]);

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function getOptionLabel(options, value, fallback) {
  if (!value) return fallback;
  const match = options.find((opt) => opt.value === value);
  return match ? match.label : value;
}

/**
 * Isolated submission boundary.
 * Replace this stub with Netlify Forms, Formspree, or an API endpoint
 * once the backend provider is chosen.
 */
async function submitInquiry(payload) {
  return {
    delivered: false,
    mode: "frontend-preview",
    payload,
  };
}

export default function MigrationInquiryForm({ labels, contactEmail }) {
  const formId = useId();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submittedBrief, setSubmittedBrief] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const pkgParam = params.get("package");
    if (pkgParam && VALID_PACKAGES.has(pkgParam)) {
      setValues((prev) => ({ ...prev, preferredPackage: pkgParam }));
    }

    const handlePackageSelect = (event) => {
      const selected = event?.detail?.packageId;
      if (selected && VALID_PACKAGES.has(selected)) {
        setValues((prev) => ({ ...prev, preferredPackage: selected }));
        setSubmittedBrief("");
        setCopied(false);
      }
    };

    window.addEventListener("select-migration-package", handlePackageSelect);
    return () => {
      window.removeEventListener(
        "select-migration-package",
        handlePackageSelect
      );
    };
  }, []);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submittedBrief) {
      setSubmittedBrief("");
      setCopied(false);
    }
  };

  const handleSetNotSureSize = () => {
    setValues((prev) => ({
      ...prev,
      sizeEstimate: labels.sizeEstimateNotSureValue,
    }));
    if (errors.sizeEstimate) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.sizeEstimate;
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = labels.errorRequired;
    }

    if (!values.email.trim()) {
      nextErrors.email = labels.errorRequired;
    } else if (!isValidEmail(values.email)) {
      nextErrors.email = labels.errorEmail;
    }

    if (!values.webflowUrl.trim()) {
      nextErrors.webflowUrl = labels.errorRequired;
    } else if (!isValidHttpUrl(values.webflowUrl)) {
      nextErrors.webflowUrl = labels.errorUrl;
    }

    if (!values.sizeEstimate.trim()) {
      nextErrors.sizeEstimate = labels.errorRequired;
    }

    if (!values.hosting) {
      nextErrors.hosting = labels.errorRequired;
    }

    if (!values.design) {
      nextErrors.design = labels.errorRequired;
    }

    if (!values.access) {
      nextErrors.access = labels.errorRequired;
    }

    return nextErrors;
  };

  const formatBrief = (data) => {
    const lines = [
      labels.briefHeading,
      "========================================",
      `${labels.nameLabel}: ${data.name.trim()}`,
      `${labels.emailLabel}: ${data.email.trim()}`,
      `${labels.webflowUrlLabel}: ${data.webflowUrl.trim()}`,
      `${labels.sizeEstimateLabel}: ${data.sizeEstimate.trim()}`,
      `${labels.packageLabel}: ${getOptionLabel(
        labels.packageOptions,
        data.preferredPackage,
        labels.notProvided
      )}`,
      `${labels.hostingLabel}: ${getOptionLabel(
        labels.hostingOptions,
        data.hosting,
        labels.notProvided
      )}`,
      `${labels.wpInstalledLabel}: ${getOptionLabel(
        labels.wpInstalledOptions,
        data.wpInstalled,
        labels.notProvided
      )}`,
      `${labels.designLabel}: ${getOptionLabel(
        labels.designOptions,
        data.design,
        labels.notProvided
      )}`,
      `${labels.customFeaturesLabel}: ${
        data.customFeatures.trim() || labels.notProvided
      }`,
      `${labels.seoLabel}: ${getOptionLabel(
        labels.seoOptions,
        data.seo,
        labels.notProvided
      )}`,
      `${labels.dnsLabel}: ${getOptionLabel(
        labels.dnsOptions,
        data.dns,
        labels.notProvided
      )}`,
      `${labels.accessLabel}: ${getOptionLabel(
        labels.accessOptions,
        data.access,
        labels.notProvided
      )}`,
      `${labels.additionalLabel}: ${
        data.additional.trim() || labels.notProvided
      }`,
    ];
    return lines.join("\n");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedBrief("");
      const firstErrorField = Object.keys(nextErrors)[0];
      const targetEl = document.getElementById(`${formId}-${firstErrorField}`);
      if (targetEl) {
        targetEl.focus();
      }
      return;
    }

    setErrors({});
    await submitInquiry(values);
    setSubmittedBrief(formatBrief(values));
    setCopied(false);
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmittedBrief("");
    setCopied(false);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = submittedBrief;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const hasErrors = Object.keys(errors).length > 0;
  const mailtoSubject = encodeURIComponent(
    `${labels.mailtoSubjectPrefix}${values.name.trim() || "Project"}`
  );
  const truncatedBrief =
    submittedBrief.length > 1500
      ? `${submittedBrief.slice(0, 1500)}\n...`
      : submittedBrief;
  const mailtoHref = `mailto:${contactEmail}?subject=${mailtoSubject}&body=${encodeURIComponent(
    truncatedBrief
  )}`;

  return (
    <div className="migration-form-shell">
      <div className="migration-security-banner" role="note">
        <p className="migration-security-title">{labels.securityBannerTitle}</p>
        <p>{labels.securityBannerBody}</p>
      </div>

      <form
        className="migration-form"
        onSubmit={handleSubmit}
        noValidate
        aria-describedby={`${formId}-data-notice`}
      >
        <fieldset className="migration-fieldset">
          <legend>{labels.fieldsetContact}</legend>

          <div className="migration-field-grid">
            <div className="migration-field">
              <label htmlFor={`${formId}-name`}>
                {labels.nameLabel}{" "}
                <span className="field-required" aria-hidden="true">
                  {labels.requiredMark}
                </span>
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder={labels.namePlaceholder}
                value={values.name}
                onChange={handleChange("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${formId}-name-err` : undefined}
              />
              {errors.name && (
                <span className="field-error" id={`${formId}-name-err`}>
                  {errors.name}
                </span>
              )}
            </div>

            <div className="migration-field">
              <label htmlFor={`${formId}-email`}>
                {labels.emailLabel}{" "}
                <span className="field-required" aria-hidden="true">
                  {labels.requiredMark}
                </span>
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={labels.emailPlaceholder}
                value={values.email}
                onChange={handleChange("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? `${formId}-email-err` : undefined
                }
              />
              {errors.email && (
                <span className="field-error" id={`${formId}-email-err`}>
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          <div className="migration-field">
            <label htmlFor={`${formId}-webflowUrl`}>
              {labels.webflowUrlLabel}{" "}
              <span className="field-required" aria-hidden="true">
                {labels.requiredMark}
              </span>
            </label>
            <input
              id={`${formId}-webflowUrl`}
              name="webflowUrl"
              type="url"
              required
              inputMode="url"
              placeholder={labels.webflowUrlPlaceholder}
              value={values.webflowUrl}
              onChange={handleChange("webflowUrl")}
              aria-invalid={Boolean(errors.webflowUrl)}
              aria-describedby={
                errors.webflowUrl
                  ? `${formId}-webflowUrl-err`
                  : `${formId}-webflowUrl-help`
              }
            />
            <span className="field-help" id={`${formId}-webflowUrl-help`}>
              {labels.webflowUrlHelp}
            </span>
            {errors.webflowUrl && (
              <span className="field-error" id={`${formId}-webflowUrl-err`}>
                {errors.webflowUrl}
              </span>
            )}
          </div>
        </fieldset>

        <fieldset className="migration-fieldset">
          <legend>{labels.fieldsetScope}</legend>

          <div className="migration-field">
            <div className="migration-label-row">
              <label htmlFor={`${formId}-sizeEstimate`}>
                {labels.sizeEstimateLabel}{" "}
                <span className="field-required" aria-hidden="true">
                  {labels.requiredMark}
                </span>
              </label>
              <button
                type="button"
                className="field-quick-btn"
                onClick={handleSetNotSureSize}
              >
                {labels.sizeEstimateNotSureBtn}
              </button>
            </div>
            <input
              id={`${formId}-sizeEstimate`}
              name="sizeEstimate"
              type="text"
              required
              placeholder={labels.sizeEstimatePlaceholder}
              value={values.sizeEstimate}
              onChange={handleChange("sizeEstimate")}
              aria-invalid={Boolean(errors.sizeEstimate)}
              aria-describedby={
                errors.sizeEstimate ? `${formId}-sizeEstimate-err` : undefined
              }
            />
            {errors.sizeEstimate && (
              <span className="field-error" id={`${formId}-sizeEstimate-err`}>
                {errors.sizeEstimate}
              </span>
            )}
          </div>

          <div className="migration-field-grid">
            <div className="migration-field">
              <label htmlFor={`${formId}-preferredPackage`}>
                {labels.packageLabel}{" "}
                <span className="field-optional">{labels.optionalTag}</span>
              </label>
              <select
                id={`${formId}-preferredPackage`}
                name="preferredPackage"
                value={values.preferredPackage}
                onChange={handleChange("preferredPackage")}
              >
                <option value="">{labels.selectPlaceholder}</option>
                {labels.packageOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="migration-field">
              <label htmlFor={`${formId}-design`}>
                {labels.designLabel}{" "}
                <span className="field-required" aria-hidden="true">
                  {labels.requiredMark}
                </span>
              </label>
              <select
                id={`${formId}-design`}
                name="design"
                required
                value={values.design}
                onChange={handleChange("design")}
                aria-invalid={Boolean(errors.design)}
                aria-describedby={
                  errors.design ? `${formId}-design-err` : undefined
                }
              >
                <option value="">{labels.selectPlaceholder}</option>
                {labels.designOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.design && (
                <span className="field-error" id={`${formId}-design-err`}>
                  {errors.design}
                </span>
              )}
            </div>
          </div>

          <div className="migration-field-grid">
            <div className="migration-field">
              <label htmlFor={`${formId}-hosting`}>
                {labels.hostingLabel}{" "}
                <span className="field-required" aria-hidden="true">
                  {labels.requiredMark}
                </span>
              </label>
              <select
                id={`${formId}-hosting`}
                name="hosting"
                required
                value={values.hosting}
                onChange={handleChange("hosting")}
                aria-invalid={Boolean(errors.hosting)}
                aria-describedby={
                  errors.hosting ? `${formId}-hosting-err` : undefined
                }
              >
                <option value="">{labels.selectPlaceholder}</option>
                {labels.hostingOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.hosting && (
                <span className="field-error" id={`${formId}-hosting-err`}>
                  {errors.hosting}
                </span>
              )}
            </div>

            <div className="migration-field">
              <label htmlFor={`${formId}-wpInstalled`}>
                {labels.wpInstalledLabel}{" "}
                <span className="field-optional">{labels.optionalTag}</span>
              </label>
              <select
                id={`${formId}-wpInstalled`}
                name="wpInstalled"
                value={values.wpInstalled}
                onChange={handleChange("wpInstalled")}
              >
                <option value="">{labels.selectPlaceholder}</option>
                {labels.wpInstalledOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        <fieldset className="migration-fieldset">
          <legend>{labels.fieldsetTechnical}</legend>

          <div className="migration-field-grid">
            <div className="migration-field">
              <label htmlFor={`${formId}-seo`}>
                {labels.seoLabel}{" "}
                <span className="field-optional">{labels.optionalTag}</span>
              </label>
              <select
                id={`${formId}-seo`}
                name="seo"
                value={values.seo}
                onChange={handleChange("seo")}
              >
                <option value="">{labels.selectPlaceholder}</option>
                {labels.seoOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="migration-field">
              <label htmlFor={`${formId}-dns`}>
                {labels.dnsLabel}{" "}
                <span className="field-optional">{labels.optionalTag}</span>
              </label>
              <select
                id={`${formId}-dns`}
                name="dns"
                value={values.dns}
                onChange={handleChange("dns")}
              >
                <option value="">{labels.selectPlaceholder}</option>
                {labels.dnsOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="migration-field">
            <label htmlFor={`${formId}-access`}>
              {labels.accessLabel}{" "}
              <span className="field-required" aria-hidden="true">
                {labels.requiredMark}
              </span>
            </label>
            <select
              id={`${formId}-access`}
              name="access"
              required
              value={values.access}
              onChange={handleChange("access")}
              aria-invalid={Boolean(errors.access)}
              aria-describedby={
                errors.access ? `${formId}-access-err` : undefined
              }
            >
              <option value="">{labels.selectPlaceholder}</option>
              {labels.accessOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.access && (
              <span className="field-error" id={`${formId}-access-err`}>
                {errors.access}
              </span>
            )}
          </div>

          <div className="migration-field">
            <label htmlFor={`${formId}-customFeatures`}>
              {labels.customFeaturesLabel}{" "}
              <span className="field-optional">{labels.optionalTag}</span>
            </label>
            <textarea
              id={`${formId}-customFeatures`}
              name="customFeatures"
              rows={3}
              placeholder={labels.customFeaturesPlaceholder}
              value={values.customFeatures}
              onChange={handleChange("customFeatures")}
            />
          </div>

          <div className="migration-field">
            <label htmlFor={`${formId}-additional`}>
              {labels.additionalLabel}{" "}
              <span className="field-optional">{labels.optionalTag}</span>
            </label>
            <textarea
              id={`${formId}-additional`}
              name="additional"
              rows={3}
              placeholder={labels.additionalPlaceholder}
              value={values.additional}
              onChange={handleChange("additional")}
            />
          </div>
        </fieldset>

        <p className="migration-data-notice" id={`${formId}-data-notice`}>
          {labels.dataNotice}
        </p>

        {hasErrors && (
          <p className="form-feedback form-feedback-error" role="alert">
            {labels.errorSummary}
          </p>
        )}

        <div className="migration-form-actions">
          <button className="send" type="submit">
            {labels.submitLabel}
          </button>
          <button
            className="migration-reset-btn"
            type="button"
            onClick={handleReset}
          >
            {labels.resetLabel}
          </button>
        </div>
      </form>

      {submittedBrief && (
        <div
          className="cyber-card migration-preview-card"
          role="status"
          aria-live="polite"
        >
          <span className="migration-preview-badge">{labels.previewBadge}</span>
          <h3>{labels.previewTitle}</h3>
          <p>{labels.previewBody}</p>
          <pre className="migration-brief-output">{submittedBrief}</pre>
          <div className="migration-preview-actions">
            <button
              type="button"
              className="outline-link"
              onClick={handleCopyBrief}
            >
              {copied ? labels.copiedBriefLabel : labels.copyBriefLabel}
            </button>
            <a className="outline-link secondary" href={mailtoHref}>
              {labels.mailtoLabel}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
