![Who Does PCI DSS Apply To? An Extensive Guide](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/who-does-pci-dss-apply.png)
The Payment Card Industry Data Security Standard (PCI DSS) is a set of security standards that businesses must follow if they process, [store or transmit payment card data](https://tentacle.co/frameworks/pcidss-assessment). But who exactly does PCI DSS apply to? Which businesses need to worry about complying with PCI standards?

In this comprehensive guide, we’ll cover everything you need to know about who needs to comply with PCI DSS and why it matters. 

## What is PCI DSS?
PCI DSS stands for Payment Card Industry Data Security Standard. It is a [set of security requirements created by the PCI Security Standards](https://listings.pcisecuritystandards.org/documents/pci_ssc_quick_guide.pdf) Council in order to protect cardholder data. 

The PCI Security Standards Council was founded by the 5 major credit card brands - Visa, Mastercard, American Express, Discover and JCB. The council maintains and updates the PCI DSS standards.

[PCI DSS requirements](https://www.pcisecuritystandards.org/) apply to any business that stores, processes or transmits cardholder data. The requirements are designed to ensure these businesses keep cardholder data secure and prevent breaches. 

Failing to comply with PCI DSS puts cardholder data at risk. It can also lead to fines, damage to reputation and loss of ability to process credit cards.

## Who Needs to Comply with PCI DSS?
Many types of businesses that handle credit or debit card transactions need to [comply with PCI DSS](https://tentacle.co/blog/post/pci-dss-compliance-checklist/). This includes:

### Merchants
Any business that accepts customer payments via credit or debit card needs to comply. This includes:

- Brick and mortar retailers who process card payments in-store
- Ecommerce stores that accept payments online
- Mail order or telephone order (MOTO) merchants who take card payments over the phone
- Restaurants, hotels and other hospitality businesses  
- Gas stations
- Healthcare providers like doctors offices and hospitals
- Non-profits and charities
- Home/repair businesses like plumbers, electricians, etc.
- Venues, events companies and ticketing agencies
- Property managers and real estate agencies 
- Travel agencies, car rental companies, etc.
- Any other business that accepts card payments, whether retail or services oriented

If your business accepts any major credit or debit card brand - Visa, Mastercard, American Express, Discover - you need to comply with PCI DSS.

### Payment Processors
Companies that process or facilitate card payments on behalf of merchants also need to be PCI compliant. This includes:

- Merchant service providers
- Payment gateways like Stripe or PayPal
- Independent sales organizations (ISOs)
- Payment facilitators 
- POS providers
- Ecommerce platform providers like WooCommerce or Shopify
- Card readers like Square or Clover
- Payment processors like Vantiv or Chase Paymentech

### Data Storage Companies
If you store cardholder data on behalf of other businesses, you need PCI compliance. For example:

- Data centers 
- Web hosting companies
- Cloud storage providers
- Managed IT service providers

### Any Service Provider that Impacts Cardholder Data
There are also service providers that don’t directly store cardholder data but could still impact the security of that data. These indirect providers may also need PCI compliance. Examples include:

- IT support companies
- Web developers
- Security providers like firewall or antivirus companies
- Marketing agencies
- Loyalty program providers
- Auditors
- Consultants
- Staffing agencies

## PCI DSS Compliance Levels
Not all businesses have to [comply with PCI DSS in the same way](https://tentacle.co/blog/post/pci-dss-audit). There are 4 compliance levels that determine what validation is required to comply. Compliance levels are based on the volume of transactions a business handles annually.

### Level 1 
Over 6 million Visa transactions OR over 2.5 million Mastercard transactions annually.

Validation requirements:
- Annual onsite security assessment by an Approved Scanning Vendor (ASV)
- Quarterly network vulnerability scans by an ASV 
- Annual Report on Compliance (ROC) completed by a Qualified Security Assessor (QSA)

### Level 2
Between 1 and 6 million Visa transactions OR 50,000 to 2.5 million Mastercard transactions annually

Validation requirements: 
- Annual Self-Assessment Questionnaire (SAQ)
- Quarterly network vulnerability scans by an ASV

### Level 3 
Between 20,000 and 1 million Visa e-commerce transactions annually

Validation requirements:
- Annual SAQ 
- Quarterly network vulnerability scans by an ASV

### Level 4
Under 1 million Visa e-commerce transactions OR under 50,000 Mastercard transactions annually 

Validation:
- Annual SAQ
- Quarterly network vulnerability scans by an ASV

Service providers have only 2 compliance levels based on transactions volume. Level 1 is over 300,000 transactions annually. Level 2 is under 300,000.

## Why PCI DSS Compliance Matters
Complying with PCI DSS may seem complicated or frustrating, especially for small businesses with limited resources. However, it’s incredibly important for any business handling cardholder data.

Here are some key reasons why PCI compliance matters:

### Avoid Data Breaches
The #1 reason to comply with PCI DSS is to avoid costly and damaging data breaches. Things like network vulnerabilities, unsecured data storage and poor key management can lead to breaches. 

PCI standards require security best practices like encryption, access controls, malware protection, etc. This helps prevent breaches and protects your business.

### Avoid Fines and Fees 
If you suffer a cardholder data breach and are found non-compliant, the card brands can impose substantial fines and fees. 

For example, Visa can fine you up to $500,000 per incident. Mastercard can fine $100,000 per day for PCI violations. Breaches are expensive - adhere to PCI to avoid these fines.

### Maintain Customer Trust
If customers’ payment information is compromised, it damages trust in your business. Losing customer confidence this way hurts your brand reputation and loyalty.

Protect customers and avoid losing business by securing cardholder data according to PCI requirements.

### Process Transactions and Accept Cards 
Ultimately if you don’t comply with PCI DSS, the card brands can prevent you from continuing to process credit card payments. 

Maintaining your ability to accept Visa, Mastercard, etc. is critical for the majority of businesses. Don’t risk losing this by ignoring PCI.

## How to Know If You Need PCI Compliance
If you're unsure whether your business needs to comply with PCI standards, here are 3 questions to ask:

1. Does your business accept credit or debit card payments from any major card brands like Visa, Mastercard, American Express, Discover, or JCB?

2. Does your business store cardholder data like account numbers, names, expiration dates or CVV codes? 

3. Do you use any third party service providers to process, transmit or store cardholder data? 

If the answer to any of these questions is YES, your business most likely needs to comply with PCI DSS requirements.

Certain industries like retail, ecommerce, hospitality, healthcare, charities, property management, IT services, marketing, business consulting, and more generally need to adhere to PCI.

When in doubt, consult with a PCI compliance specialist who can evaluate your systems and operations to be sure.

## How to Comply with PCI DSS 
Once you determine PCI DSS applies to your business, you need to take steps to comply. Here is a high-level overview of how to achieve and maintain PCI compliance:

- **Assess** - Document your credit card processing methods, data storage, systems, policies, etc. and identify any vulnerabilities or non-compliant areas.

- **Remediate** - Using the assessment results, fix any vulnerabilities or gaps by implementing required PCI controls like encryption, access restrictions, AV software, etc.

- **Report** - Complete the required PCI validation steps for your compliance level like assessments, questionnaires or scans.

- **Maintain** - PCI compliance must be ongoing. Continuously monitor systems, reassess annually, stay on top of requirement changes.

Completing these steps to comply with PCI DSS requires thorough understanding of the standards. Most businesses benefit from partnering with a certified Qualified Security Assessor (QSA) to guide them.

A QSA will educate you on PCI controls, assist with implementation, and help streamline validation and reporting. This ensures you meet all requirements while minimizing business disruption. Investing in professional PCI compliance services is highly recommended.

## PCI DSS Requirements Summary
The specific technical and operational PCI DSS requirements can be summarized into 6 main domains: 

### 1. Build & Maintain a Secure Network 
Requirements like firewalls, changing defaults, and segmentation of cardholder data environments.

### 2. Protect Cardholder Data
Encryption, data minimization, and secure storage and handling of data. 

### 3. Maintain a Vulnerability Management Program
Protect systems against malware and update software/OS patches frequently.

### 4. Implement Strong Access Controls 
Restrict access to data via unique IDs, PINs, passwords, physical controls, etc.

### 5. Regularly Monitor and Test Networks
Detect unauthorized activity with file integrity monitoring, intrusion detection, penetration testing, etc.

### 6. Maintain an Information Security Policy
Define security policies and procedures to ensure PCI compliance is maintained.

There are over 200 sub-requirements across these 6 domains. Working with a QSA helps significantly in navigating what's needed for your business.

## Streamline PCI DSS Compliance with Tentacle
Tentacle streamlines the path to PCI DSS compliance, effortlessly merging your existing security procedures with the PCI DSS framework. This simplifies the assessment of how well your current security measures align with PCI DSS requirements, allowing you to identify strengths and areas for enhancement.

Embark on your PCI DSS compliance journey today by signing up for a complimentary Tentacle account. If you wish to explore our advanced features, feel free to contact us at [sales@tentacleco.com](mailto:sales@tentacleco.com) to set up a trial.
