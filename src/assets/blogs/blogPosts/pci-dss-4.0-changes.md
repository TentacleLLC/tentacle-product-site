![Key Changes in PCI DSS 4.0: What You Need to Know](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/pci4-changes.png)
The Payment Card Industry Data Security Standard (PCI DSS) provides a baseline set of security requirements for protecting cardholder data. First launched in 2004 by the PCI Security Standards Council (PCI SSC), the standard has evolved over time to address emerging threats and technologies.

On March 31, 2022, PCI SSC released the latest iteration - [PCI DSS 4.0](https://tentacle.co/frameworks/pci4-assessment). This major update aims to facilitate security as an ongoing process, enable flexibility to accommodate advancing technologies, enhance validation methods, and ensure the standard continues to meet the needs of the evolving payments industry.  

This blog post will outline the motivation behind the update, explain the implementation timeframes, summarize key changes, and describe [what PCI DSS 4.0 means](https://listings.pcisecuritystandards.org/documents/PCI-DSS-v3-2-1-to-v4-0-Summary-of-Changes-r1.pdf) for merchants and service providers.

## Why Update to PCI DSS 4.0?
With ecommerce expanding exponentially and threats becoming more sophisticated, PCI SSC recognized the need to overhaul PCI DSS to address:

### Emerging Threats
New requirements intend to prevent attacks like phishing, ecommerce and e-skimming fraud. There is increased multifactor authentication to counter credential stuffing.

### Cloud Computing
Clarified requirements facilitate implementation of controls by merchants leveraging cloud environments. Requirements are updated to suit modern infrastructure.  

### Flexible Controls
The major change is adopting the customized approach for meeting requirements based on individual entity risks and technologies. This provides more flexibility.  

### Enhanced Testing Procedures
Added clarity around methods for testing and guidelines for assessors to improve consistency in testing procedures and reporting.

## When Does PCI DSS 4.0 Take Effect?
* PCI DSS v3.2.1 remains active until March 31, 2024. 
* From March 31, 2024, all new PCI DSS assessments must use v4.0.  
* Some requirements are best practices until March 31, 2025.
* After March 31, 2025, all [requirements in PCI DSS v4.0](https://tentacle.co/blog/post/pci-dss-4.0-requirements/) become effective.  

The two-year overlap allows time for organizations to understand changes and become compliant with the updated requirements. Let's explore the major changes in PCI DSS 4.0.  

## Notable Changes in PCI DSS 4.0  
The changes in [PCI DSS 4.0 aim to clarify requirements](https://www.pcisecuritystandards.org/documents/PCI-DSS-v4-0-At-A-Glance.pdf), enhance flexibility, improve testing procedures, and address emerging threats and technologies. Some key changes include:  

### Customized Approach  
The most impactful change is the introduction of the customized approach for implementing controls based on an organization's unique environment. This facilitates flexibility in compliance.  

### Multi-factor Authentication  
There are major updates to multifactor authentication (MFA) requirements, such as MFA for all personnel accessing cardholder data and additional MFA guidance.  

### Password Management  
Significant updates to password requirements include increasing minimum password length to 12 characters and additional measures for creating and protecting passwords.

### Vulnerability Management  
Enhancements for vulnerability management such as additional internal and external scanning requirements and addressing vulnerabilities beyond just critical and high.   

### Enhanced Testing Procedures
Added clarity around methods for testing requirements and responsibilities of assessors to improve consistency in testing procedures.  


Below is an in-depth look at some of the major changes in PCI DSS 4.0.  

### Customized Approach for Implementation  
The customized approach provides methodology and guidance to implement controls that meet the intent of PCI DSS requirements while accommodating individual entity risks and technologies.   

It will allow entities to take advantage of new technologies and alternative methods for protecting cardholder data, as long as they have appropriate documentation, risk analysis, and assessor validation.  

Entities will work with their assessor to review documentation and confirm that objectives are met via alternative controls. This facilitates flexibility and innovation in implementing PCI DSS requirements.  

The customized approach documentation contains:  

* Control objectives - the intent behind the PCI DSS requirements.  
* Controls matrix - links objectives to alternative controls the entity will implement.   
* Targeted risk analysis - evaluates residual risk of alternate controls and defines additional controls to reduce risk.  

Assessors will review documentation and validate that objectives are met using the alternate controls.  

### Updates to Multifactor Authentication  
There are major updates to multifactor authentication (MFA) requirements in PCI DSS 4.0:

#### MFA for All Access to Cardholder Data   
 * PCI DSS now requires MFA for all personnel accessing cardholder data or systems within cardholder data environment (CDE).  

#### Additional MFA Requirements    
 * Secure implementation and management requirements for multifactor systems.  
 * MFA for any use of single-factor passwords.  

#### Guidance on Proper MFA Systems    
 * Using risk-based authentication and stepping up authentication requirements based on risk.   
 * Ensuring multifactor is enforced for all types of access into CDE - such as virtual private network (VPN), remote access, etc.  

Adopting additional MFA provides enhanced protection of accounts and systems from stolen credentials.  

### Enhanced Password Management  
With stolen passwords being a major attack vector, PCI DSS 4.0 also aims to enhance password policies:   

#### Increased Password Length    
 * Minimum password length increased from 7 to 12 characters.       
 * For systems not supporting 12 characters, 8 is temporarily allowed until March 31, 2025.  

#### Additional Password Controls    
 * Added guidance around proper password hashes, encryption, and key management when masking passwords for storage.  
 * Account lockouts after 10 invalid login attempts, to prevent brute force attacks.   

These password management improvements will help mitigate risks from password cracking and theft.   

### Changes to Vulnerability Management   
PCI DSS 4.0 also introduces enhancements in vulnerability management requirements:  

#### Expanded Internal Scanning    
 * Requires authenticated internal vulnerability scans for improved scanning coverage.    
 * Managing all applicable vulnerabilities beyond just critical and high risk.  

#### Enhanced External Scanning    
 * Rescanning after any significant changes to environment.     
 * Supporting merchant penetration testing for service providers.  

Added vulnerability detection aims to ensure known weaknesses are addressed before they can be exploited in an attack.   

### Updated Testing Procedures   
To improve consistency in testing procedures between different assessors, PCI DSS 4.0 clarifies testing procedures:    

* Added testing methods - to define how assessors will test for compliance.  
* Removed sampling guidance - to prevent inconsistent sample sizes between assessments.  
* Enhanced testing procedures - to ensure sufficient testing coverage.

These methodology improvements will facilitate unified processes for vendors and assessors.  

## What Does PCI DSS 4.0 Mean for Businesses?
For merchants and service providers, PCI DSS 4.0 will necessitate changes to achieve and maintain compliance. Some key considerations include:

### Understand New and Updated Requirements  
Review all changes in PCI DSS 4.0 to understand the new and evolved requirements impacting your compliance obligations.  

### Enhance Authentication Controls  
Implement MFA for all personnel accessing card data, ensure secure configuration, and adopt controls like risk-based authentication.     

### Update Technology Policies  
Update password policies, vulnerability management programs, system configurations, etc. per PCI DSS 4.0 expectations.  

### Adopt Customized Approach (Optional)
Leverage customized approach guidance to design alternative controls suited to your unique risks and technologies, with assessor approval.  

### Budget for Compliance Resources
Factor in resources like staff training time, updated tools/technologies, external assessor testing fees, etc. that may be required for continued compliance.  

Staying compliant with PCI DSS is an ongoing obligation requiring dedicated resources and updated controls adapted to emerging cyber threats.  

## Achieving PCI DSS 4.0 Readiness with Tentacle
Tentacle helps you prepare for PCI DSS 4.0 by integrating your current security controls with the updated framework. This facilitates assessing alignment with new PCI DSS 4.0 requirements, allowing you to identify strengths and gaps.

Get started on your PCI DSS 4.0 readiness journey today by signing up for a free Tentacle account. To explore advanced features supporting your transition to PCI DSS 4.0, contact our sales team at sales@tentacleco.com to start a premium trial.
