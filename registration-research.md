# Registration Page Inspection

Source: https://services.gst.gov.in/services/quicklinks/registration

The live page rendered a JavaScript loading state in the browser, but its HTML exposed the page title and key content labels. The page title is “Goods & Services Tax (GST) | Registration”. The visible content hierarchy is a shared GST portal shell followed by a breadcrumb-like trail: “Home”, “Services”, “Registration”. The main section is titled “Registration Quick Links” and includes four actions: “New Registration”, “Track Application Status”, “Application for Filing Clarifications”, and “Home State GSK selection for Promoter/Director of specific COBs”. A “Loading...” state and a “Top” utility are also present in the source.

Implementation direction: preserve the existing home page header, royal-blue navigation, card radii, pale-blue background, compact typography, and footer. For the Registration route, use a breadcrumb band and a larger, clean quick-link workspace with four action cards. The page should feel like the same GST portal rather than a separate visual system, and it should be responsive for mobile.
