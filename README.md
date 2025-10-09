# Tentacle Product Site Web App

The Tentacle product site serves as the primary marketing site, blog, resource center, and marketing data capture tool.  This site lives at https://tentacle.co

The site is an Angular Server Side Rendered (SSR) application.  The server side rendering architecture was chosen to address SEO challenges with SPA javascript applications.  Many pages/components are wired with Google Analytics (GA) tagging and options for A/B testing.  This allows for tests and experimentation.  Services that power GA and other SEO critical processes are outlined below.  

## 🌍 Running Locally 

### Dependencies

- Node
- Angular CLI

Clone the repository and install node modules 

    npm i


Create a local development server:

    ng serve

Once the build compiles, you can view it at `http://localhost:4200/`


## 🚀 Branches and Deployment

The `main` branch will automatically deploy via a CI/CD pipeline in AWS CodePipeline.   As soon as changes are detected in the branch, the code is moved into the cloud, built using AWS codeBuild, and deployed on AWS ElasticBeanstalk.  The final stage of the build process will wildcard invalidate the AWS CloudFront cache so that the latest changes are viewable for all new users.  

Pipeline is configured for SNS topics to fire on completion.  This can be leveraged to fire notifications like SMS alerts each time the pipeline runs. 

**Note**: The current ELB instance platform (Node.js running on 64bit Amazon Linux) is deprecated and should be updated in the future.  It currently requires no immediate attention but should be addressed long term.  This just requires some dev ops adjustments to the CodePipeline buildSpec file as the newer ELB platforms require a different folder structure from the pipeline output.  

## 🚧 Adding Pages & Content

### New Page Components
This section outlines how to add new page components, add the routes, route meta data, and sitemap.xml.   🚧 This section in under construction.

### Adding a Blog or Press Release
Steps to add proper meta data and markdown. 🚧 This section in under construction.



## 🚧 Main Services

### google analytics service
This section is under construction.

### seo service
This section is under construction.

### zapier service
This section is under construction.

### cookie service
This section is under construction.
