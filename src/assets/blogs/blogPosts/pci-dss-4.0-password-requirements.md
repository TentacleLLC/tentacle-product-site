![PCI 4.0: Stronger Password Requirements for Improved Data Security](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/pci4-requirements.png)
The release of the [Payment Card Industry Data Security Standard (PCI DSS) version 4.0](https://tentacle.co/frameworks/pci4-assessment) brings stronger password protections for safeguarding cardholder data. Compliance with the updated requirements aims to reduce data breaches stemming from weak or compromised credentials.

This blog covers the key [PCI 4.0 password changes](https://listings.pcisecuritystandards.org/documents/PCI-DSS-v3-2-1-to-v4-0-Summary-of-Changes-r1.pdf%29) organizations need to adopt.

## Length and Complexity Mandates

### Increased Minimum Password Length
PCI DSS 4.0 increases the minimum password length from 7 to __12 characters__. Passwords must also continue including a mix of numerical digits and alphabetic characters. 

12-character passwords, when properly complex, take an estimated 34,000 years to crack versus just 6 minutes for 7-character variants. The greatly increased computational time thwarts brute force login attempts.

### Legacy System Exception
For legacy systems unable to support 12-character passwords, an exception permits __minimum 8-character__ passwords. 

While less robust, 8-character passwords still offer improved protection over the former 7-character baseline.

## Multifactor Authentication

### Comprehensive MFA Mandate 
PCI 4.0 __mandates multi-factor authentication (MFA) for all access__ to cardholder data environments, not just remote access.

Requiring an additional factor beyond passwords reduces the chances of unauthorized access via compromised credentials, as attackers would need to bypass both factors.

### Allowed MFA Methods 
Industry acceptable MFA methods include:

- One-time passcodes via texts, emails or authenticator apps
- Push notifications to registered devices  
- Biometric authentication with fingerprints, facial recognition, etc.

### MFA for Service Providers
The MFA mandate extends to service providers accessing shared payment environments. Provider accounts are common attack vectors.

## System and Application Accounts 

### Enforce Complexity Standards
Complexity standards including minimum length, special characters, case sensitivity and passcode uniqueness must be applied to __application and system-level account passwords__.

These operational accounts have privileged access needing protection.

### Change Requirements 
System and application account passwords specifically now require __periodic changing__ versus static credentials. Change frequency should align to assessed risk levels.  

Regular rotation thwarts exposure even if passwords leak.

## What To Do Next For Compliance 

### Password Policy Updates  
Update password policies to meet new length, complexity and MFA mandates across user and admin accounts along with device and system logins.  

Publish updated policies enterprise-wide.

### Enable MFA Everywhere
Roll out MFA to all personnel accessing card data, including internal employees and third-party providers. 

Target system and application login portals first.

### Perform Risk Assessments
Conduct password risk analysis for key systems to tailor password change cycles according to sensitivity.

Build rotation schedules addressing higher risks first.

Migrating to PCI 4.0 ensures more airtight password protections and access controls for sensitive cardholder data. Strong passcodes integrated with multifactor authentication provide layered defenses against escalating cyberattacks targeting finances.

## The Bottom Line
PCI DSS 4.0 obligates businesses to adopt modern password best practices. Organizations must implement lengthier and more complex passcodes in tandem with comprehensive multi-factor authentication to comply.

These elevated safeguards make stolen credentials far less useful to hackers. Companies who neglect the new requirements risk falling victim to preventable data breaches and card fraud through weak passwords.

Protect cardholder environments by upgrading password policies today. Start your journey to full PCI 4.0 compliance with Tentacle by signing up for free account.
