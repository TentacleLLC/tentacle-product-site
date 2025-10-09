![Performing an Effective IT Risk Assessment](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/it-risk-assessment.png)

Data breaches, network software exploitation, utility shutdowns: even a cursory glance at headlines today is enough to send a shiver up the most confident executive’s spine. It seems that with every passing news cycle, foreboding tales of increasingly-damaging cyber attacks fill our feeds, raising new questions about the security postures of critical businesses and prompting the need to conduct (or refresh) cybersecurity risk assessments.

So what concrete actions can your business take today? The natural first step is to conduct (or refresh) an IT risk assessment to understand your technology environment’s current weaknesses.

What is an IT risk assessment? It’s a methodology for understanding threats and vulnerabilities that may negatively impact your technology environment (the combination of threats and vulnerabilities are known as risks), how to rank these potential negative impacts, and how to identify and prioritize different mitigation strategies to effectively address them.  

A quick scan of “how to conduct an IT risk assessment” on the internet yields a seemingly-endless set of guides that include techniques that require significant time and resources, along with plugs for consulting services that are priced out of your budget.

We’re here to provide you with a simplified, yet effective, way to move forward. Here are the five key steps required to complete an IT risk assessment:
## Step 1: Create a Total Asset Inventory
How can you protect items you don’t know you have? It’s nearly impossible. To fully understand the risks to your systems, you need to draw up a ***total asset inventory***. This list may include your organization’s:
-   Hardware (e.g. computers, monitors)
-   Software (e.g. custom internal applications, computer operating systems)    
-   Network equipment (e.g. routers, on-premise network)   
-   Databases (e.g. on-premise/dedicated servers)    
-   Data sources (e.g. employee payroll information, customer data)   
-   Third-party applications (e.g. Google, Slack) 
-   Third-party relationships (e.g. contractors)

For each asset on this list, compile the key identifiers and attributes. Keep in mind that different types of assets will require different defining criteria. Potential helpful attributes include:
-   Serial number
-   Manufacturer
-   Software license expiration date
-   Physical location    
-   Primary owner (i.e. the employee primarily responsible for the asset)

To help you compile your list of assets, you can reference:
-   Your configuration management database  
-   Server lists
-   Active and passive discovery scans
-   Interviews with technical stakeholders

A best practice is a full listing of assets. However, if you are pressed for resources and time, a listing of the most critical assets will allow your organization to prioritize these resources during a risk assessment.

Your asset list will likely look something like the following simplified table, with the specific rows (assets) and columns (identifiers/attributes) tailored towards your organization’s specific needs.

**![IT risk assessment asset list](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/performingAssessment_table.png#unrounded)**
## Step 2: Create a List of Threats
How do you understand what situations pose a risk to your enterprise? An important aspect of understanding risks is understanding ***threats***, which are people or events that may harm your organization. Threats, when used to exploit specific vulnerabilities, result in risks.

Threats to your organization may include:
-   External threats directly targeted at your security environment from criminal enterprises or individuals (e.g. social engineering attacks designed to deliver malware, ransomware attacks, distributed denial of service (DDoS) attacks, cloud service attacks)
-   Internal threats that may directly impact your security environment (e.g. accidental misuse by employees, deliberate misuse by disgruntled employees)
-   Indirect threats to your security environment (e.g. environmental threats, such as a flooding of a data center; physical threats, such as unauthorized facility access; site support threats, such as improper maintenance)
    
For each threat on this list, compile the key drivers and potential outcomes. This list may include the following:
-   Potential actors
-   Threat description
-   Potential damage
-   Applicability to the organization
-   The organization’s subject matter expert
    
Additionally, for each threat, estimate the likelihood of the threat occurring. Potential classifications include:
-   Frequent
-   Likely
-   Possible    
-   Unlikely   
-   Remote
    
 To help you compile your list of potential threats, you can reference:

-   Your audits
-   Security bulletins    
-   News articles   
-   Cybersecurity research    
-   Previously-identified vulnerabilities in firewalls
    
A best practice is a full listing of threats. However, if you are pressed for resources and time, a listing of the most critical threats will allow your organization to prioritize its analysis during a risk assessment.

Your threat list will likely look something like the following simplified table, with the specific rows (threats) and columns (drivers/outcomes) tailored towards your organization’s specific needs. Remember to include the likelihood of the threat occurring for each row.

**![IT risk assessment threat list](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/threat-list.png#unroundedheight)**
## Step 3: Create a List of Vulnerabilities

How do you understand what weaknesses in your systems or operations pose a risk to your enterprise? An important aspect of understanding these weaknesses is identifying ***vulnerabilities***, which are weaknesses that expose an organization to the types of threats outlined in Step 2.

Your organization’s vulnerabilities may include:
-   Security patch vulnerabilities (e.g. operating system flaws)    
-   Configuration vulnerabilities (e.g. unused ports);   
-   Credential vulnerabilities (e.g. the use of default passwords)    
-   Network vulnerabilities (e.g. a lack of distributed denial-of-service (DDOS) protection)   
-   Zero-day vulnerabilities (e.g. a flaw unknown to a system user or a system vendor which is then exploited by a hacker)    
-   Environmental vulnerabilities (e.g. data site location in a flood zone)    
-   Physical vulnerabilities (e.g. a lack of locking doors on the security perimeter)    
-   Site support threats (e.g. poorly-functioning backup power sources)
    
For each vulnerability on this list, compile the key drivers and potential outcomes. This list may include the following:
-   The asset (from Step 1) that is most vulnerable    
-   Vulnerability description    
-   Potential damage    
-   The organization’s subject matter expert
    
Additionally, for each vulnerability, estimate the likely impact on the organization, should the vulnerability be exploited. Potential classifications include:
-   Catastrophic    
-   Major    
-   Moderate    
-   Minor    
-   Negligible
    
To help compile your list of potential vulnerabilities, you can reference:
-   Your assets (outlined in Step 1), which may aid your brainstorming process    
-   Vulnerability scans    
-   Vulnerabilities in your organization’s processes that have been previously-identified    
-   Vulnerabilities in your organization’s personnel that have been previously-identified
    
A best practice is a full listing of vulnerabilities. However, if you are pressed for resources and time, a listing of the most severe vulnerabilities will allow your organization to prioritize its analysis during a risk assessment.  

Your vulnerabilities list will likely look something like the following simplified table, with the specific rows (vulnerabilities) and columns (drivers/outcomes) tailored towards your organization’s specific needs. For each row, remember to include the likely impact on the organization, should the vulnerability be exploited.

**![IT risk assessment vulnerabilities list](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/vulnerability-list.png#unroundedheight)**
## Step 4: Combine Threats and Vulnerabilities to Calculate Risk
Now that we’ve compiled our assets (Step 1), threats (Step 2), and vulnerabilities (Step 3), we can bring it all together to help identify key risks to the organization.

Risks are essentially combinations of threats and vulnerabilities. Recall that for threats we focused on the likelihood of occurrence. For vulnerabilities, we focused on the expected magnitude of impact, if a negative event were to occur.

Risks can fall into different categories, such as:
-   Financial risks    
-   Operational risks   
-   Compliance risks    
-   Security risks
    
For our current purposes, we will focus on security risk.

Review your list of threats (Step 2) and vulnerabilities (Step 3) and contemplate which combinations may pose the largest threat to your organization.

For example:
-   Ransomware actor (threat), combined with unsecured ports (vulnerability), may lead to a potential ransomware attack (risk).    
-   Social engineering (threat), combined with under trained employees (vulnerability), may lead to a disclosure of confidential client information (risk).
    
Your risks list will likely look something like the following simplified table, with the specific rows (risks) and columns (drivers/outcomes). For each row, remember to include both:
-   The likelihood of the threat (leveraging insights from Step 2)    
-   The likely impact on the organization, if the event were to occur (leveraging insights from Step 3)

**![IT risk assessment risks list](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/risks-list.png#unrounded)**
In order to assign an overall risk score to each line-item, assess the combination of likelihood and impact.

At Tentacle, we use the Risk Index Calculation Table shown below to help us assign an overall risk score. Note that this represents the inherent risk score, which assumes that the organization has not taken steps to protect itself from these particular risks. We use four classification levels:
-   Critical    
-   High    
-   Moderate    
-   Low

![risk index calculation table](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/risk-index-table.png#unrounded)

Leveraging the table above, we come up with the inherent risk scores shown below.

![IT risk assessment table with inherent risk scores](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/inherent-risk-scores.png#unrounded)

Use these inherent risk scores to help your organization prioritize next steps to improve its security posture.
## Step 5: Record Proposed Risk Treatments and Dashboard
Once risks have been recorded and ranked, identify the following types of items for each risk:
-   Risk treatment (whether the organization will avoid, mitigate, transfer, or accept the risk)    
-   Tip: For all risk acceptance decisions, your organization should document a risk acceptance form outlining the nature of the risk, benefits of accepting the risk, any other pertinent information, and obtain risk acceptance signatures of the responsible parties.
-   Risk mitigation activities (specific potential steps that should be taken to reduce risk)    
-   Risk owners (the person in the organization best-equipped to assess and implement solutions)    
-   Due dates (for any required procedural changes)    
-   Status (on whether procedural changes have been implemented)  

Update your prior risk table to include these types of risk parameters, similar to the simplified example below.

![IT risk assessment table with updates](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/updated-risk-table.png#unrounded)

If you find that your organization has taken substantial steps to remedy some of these risks, add another column to your risk chart to reflect the residual risk.

Finally, take your list of risks, along with the inherent risk score (or residual risk score, as applicable), and convert it into a risk heatmap, as shown below. (We have mapped the Ransomware attack risk, for illustrative purposes.)

This mapping exercise can help management better visualize and prioritize its next steps for addressing risks.

![risk heatmap](https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/blog-assets/risk-heatmap.png#unrounded)

**And that’s it! You now have an IT cybersecurity risk assessment.**

We recommend that you develop a schedule to ensure that your organization is regularly monitoring and updating these items. Additionally, we recommend that your organization re-perform an IT cybersecurity risk assessment at least annually.

To take your information security posture to the next level, including seeing how specific controls may mitigate your organization’s various inherent risks, click [here](https://tentacle.io/sign-up) to create a free Tentacle account.
