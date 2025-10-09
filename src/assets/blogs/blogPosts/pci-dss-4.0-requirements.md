![What You Need to Know About PCI 4.0 Requirements](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/pci4-what-know.png)
In March 2022, the Payment Card Industry Security Standards Council (PCI SSC) published version 4.0 of the PCI Data Security Standard (PCI DSS). This update modernizes the compliance framework to accommodate new payment technologies like mobile wallets and cryptographic advances.

For merchants and payment processors, understanding these [PCI 4.0 requirements](https://tentacle.co/frameworks/pci4-assessment) will be essential to future compliance efforts and ensuring security controls meet evolving fraud threats.

Below we break down exactly what [comprises PCI DSS 4.0](https://www.commerce.uwo.ca/pdf/PCI-DSS-v4_0.pdf), new obligations around access controls and monitoring, and how businesses can prepare for future adoption.

## PCI DSS 4.0 Core Components
Before detailing specific changes, it helps to level-set **what comprises PCI DSS 4.0 at a high level**:

### Main Requirement Categories
As with past versions, primary requirements fall under 6 broad categories:

1. **Network & Application Security**: Firewalls, encryption, and system protections
2. **Access Controls**: Authentication safeguards and restricting data access 
3. **Data Controls**: Securing cardholder data storage and transmission  
4. **Infrastructure Monitoring**: System logging, testing, and intrusion detection  
5. **Policies & Procedures**: Documentation, policies, security awareness 
6. **Third-parties**: Managing service provider PCI compliance

New sub-requirements may appear under these categories, but the themes stay consistent from PCI DSS 3.2.

### Testing Procedures
**Testing procedures correspond to each requirement** to validate through external assessment or self-evaluation that controls were met adequately. Expect more emphasis on validating risk-based approaches in areas like breach response and system monitoring. 

### SAQ Evaluation Types  
For merchants and providers that qualify, **PCI DSS 4.0 updates eligibility criteria and questions across all SAQ types**. So while self-assessment offers simplicity over external evaluations, ensure your operations still fall under SAQ allowances.

### General Guidance  
While not authoritative like requirements, PCI 4.0 **supplies various guidance columns** with advice on new considerations around areas like password rules and cloud assets. Treat guidance helpfully when implementing new controls.

### Reference Appendices 
For further context, PCI DSS 4 additionally includes appendices with additional details on concepts like the Customized Approach for requirements and guidance on areas like secure deletion.

## Notable New & Updated Requirements 
While PCI DSS 4 doesn’t radically modify the standard’s overall framework, specific requirements introduce important changes and considerations to keep pace with modern payment security challenges:

### Expanded Network Segmentation Needs
Previously, PCI DSS v3.2 stopped short of mandating network segmentation best practices to restrict cardholder data access. PCI 4.0 goes farther by specifically requiring protections in key areas:

- Isolating payment systems from other networks per 1.4  
- Securing connections between discrete networks per 1.4.1
- Restricting traffic between untrusted networks and card data environments under 1.5


Proper network segmentation makes meeting many other PCI requirements considerably easier. So expect added emphasis here from assessors.

### Continuous Security Monitoring 
Rather than point-in-time compliance, [PCI DSS 4.0 wants businesses constantly monitoring the security](https://blog.pcisecuritystandards.org/pci-dss-v4-0-resource-hub) of in-scope systems and data:  

- Added detections for unauthorized network and endpoint changes per 11.5  
- Daily inspection for malicious scripts injected into payment pages under 11.6  
- Greatly expanded logging analysis and alerting required under 10.7

Plan for considerable effort around diagnostic and monitoring improvements to fulfill PCI’s shift left on security.

### Enhanced Access Governance
With compromised credentials presenting the top data breach vector, PCI 4.0 significantly expands requirements around access controls and identity management:

- MFA mandated for all personnel accessing payment systems per 8.4 (not just remote)  
- System access reviews required quarterly under 7.2.5  
- Stricter service provider password rules added via 8.3.10  

Ensure to thoroughly inventory both internal teams and third-parties with payment systems access to assess expanded MFA and governance obligations.

### Customized Security Approaches
A major focus in PCI DSS 4 is enhancing flexibility beyond a one-size-fits-all approach to requirements. Namely by introducing formal support for customized security control validations. 

The customized methodology allows companies to leverage existing security investments that achieve core requirement objectives but may use different controls or processes than defined procedures. This caters better to enterprises with mature security programs already incorporated.

If considering this approach, ensure to thoroughly document how customized controls sufficiently reduce risks per requirements. And seek qualified assessor guidance on supplemental testing procedures to validate equivalent security levels.

## Steps to Prepare for PCI DSS 4 Adoption 
With [PCI DSS 4.0 bringing important changes](https://tentacle.co/blog/post/pci-dss-4.0-changes/) to requirements and compliance processes, merchants and service providers should focus on the following initiatives over the coming 24 months to ready security programs:

### Review All Requirement Changes in Depth
Get granular on every PCI DSS 4.0 requirement change to reveal any gaps in existing controls or policy needs. Don’t rely solely on summaries.   

### Build a Gap Assessment Framework
Catalog all requirements against current controls and procedures to reveal where obligation gaps exist that need remediation before officially transitioning to PCI 4.0.

### Construct Upgrade Roadmaps 
Outline all planned policy, process, and technology changes required for closing gaps uncovered. Include order of operations, timelines and budgetary needs.  

### Seek Compliance Partner Guidance
Workshops and discovery assessments from experienced partners prove extremely helpful for planning PCI DSS v4.0 adoption strategy. Leverage their expertise.

### Test and Validate New Controls
Before formally attesting to compliance under PCI 4.0, rigorously pen test and validate all updated protections and processes function as intended.

Staying ahead of the curve on PCI DSS 4.0 requirements will help ensure payment security innovation keeps pace with accelerating online fraud. Reach out for personalized adoption planning and resources.

Here is a rewrite of the content about Tentacle and PCI DSS compliance for PCI 4.0:

## Achieving PCI 4.0 Compliance with Tentacle
With the release of PCI DSS 4.0, businesses now face updated requirements for protecting cardholder data security. Tentacle helps simplify your transition by correlating existing controls against PCI 4.0 obligations. 

Get started on your PCI 4.0 compliance journey today by creating a free Tentacle account. To learn about advanced features like custom control frameworks and requirements mapping, contact our team at sales@tentacleco.com to schedule a personalized demo. We’re here to help securely progress your compliance program into the future.
