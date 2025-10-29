# **Twin Chat Pipilines**

# Web Frontend CI/CD Pipeline Documentation


The web frontend is deployed within a Docker container on an AWS EC2 instance. This instance is provisioned with Docker installed, facilitating containerized deployment. The web frontend serves the application at the following IP address: http://54.196.171.39, and public IPv4 DNS: ec2-54-196-171-39.compute-1.amazonaws.com. Additionally, it is associated with the domain https://www.chat.twin4ever.com, providing users with a recognizable and accessible entry point to the service.

Before deploying the service, it's essential to configure the EC2 instance with the required operating system (OS) and software dependencies. This includes setting up the necessary environment variables, installing any prerequisite packages, and ensuring network configurations align with the application's requirements. Proper configuration ensures seamless deployment and reliable service delivery.

## Configuring the EC2 machine

We have prepared an Amazon Machine Image (AMI) containing all the required software components. However, detailed steps are provided below for deploying the software from scratch, should the need arise.

> **Note**
>
> The AMI is located in the Stockholm region (`us-east-1`) by the name `twin-web-server-image-2024` and ID `ami-01ee7eb355bd5f334`.

We advise, that Ubuntu is used as the Operating System of the EC2 machine, since the commands provided work for Ubuntu.

### Network Configuration

The project leverages the default VPC with ID `vpc-0dbf9e4969251e48b`, with 3 subnets, 1 route table and an Internet Gateway configured. The EC2 machine is configured with a Security Group by ID `sg-0175ac6251a291a8e`, as a firewall for access on the ports 22 (SSH), 80 (HTTP), and 443 (HTTPS).

- **Connecting to the EC2 instance via SSH:**

    To connect you will need the `frontend_web.pem` keys. Ask the cloud administrator for these keys to access. Change your privileges for they keys before accessing. Finally, in the directory where the keys are located, enter the following command:

    `ssh -i "<location of the keys>" <user>@<public ip of the machine or public dns>`

    This is an example:

    `ssh -i "frontend_web.pem" ubuntu@ec2-54-196-171-39.compute-1.amazonaws.com`

    >   **Note**
    >
    >   It is important to enter the directory where the `frontend_web.pem` keys are located after the `-i` flag, or cd to that directory first.
  
      Currently, the port 22 is open for everybody (`0.0.0.0/0`), it is advisable to change the rule to the specific public IP that is going to SSH into the machine.

### Software Configuration

Once, you have SSH into the machine, you need to install the following list of software:

- Npm
- Docker
- Nginx
- The GitHub Actions Runner Service

Following, there is a guide to install each tool:

- **Npm**:

    ```
    # installs NVM (Node Version Manager)
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

    # download and install Node.js
    nvm install 20

    # verifies the right Node.js version is in the environment
    node -v # should print `v20.12.2`

    # verifies the right NPM version is in the environment
    npm -v # should print `10.5.0`
    ```

- **Docker**:

    ```
    # install docker
    sudo snap install docker

    # create the docker group if it does not exist
    sudo groupadd docker

    # add your user to the docker group
    sudo usermod -aG docker $USER

    # restart docker to apply changes
    sudo systemctl restart docker

    # check if docker can be run without root
    docker run hello-world
    ```

    It is important that docker can be run without using `root`, otherwise the GitHub Actions service won't be able to initialize the commands to run the Docker container.

    There is this good stack overflow post regarding the Docker issue: https://stackoverflow.com/questions/48957195/how-to-fix-docker-got-permission-denied-issue

- **Nginx**

    ```
    sudo apt update && sudo apt install nginx
    ```

- **GitHub Actions Runner Service**

    In case you need to register a new runner, go to this page to do so:

    https://github.com/twin-webdev/twin_front/settings/actions/runners

    Keep in mind that you need to be given access as an "owner" of the twin-webdev GitHub organization. To access the secrets and runners section of GitHub Actions

    ```
    # in the `~` directory 
    # Create a folder
    mkdir actions-runner && cd actions-runner
    
    # Download the latest runner package
    curl -o actions-runner-linux-x64-2.315.0.tar.gz -L https://github.com/actions/runner/releases/download/v2.315.0/actions-runner-linux-x64-2.315.0.tar.gz
    
    # Optional: Validate the hash
    echo "6362646b67613c6981db76f4d25e68e463a9af2cc8d16e31bfeabe39153606a0  actions-runner-linux-x64-2.315.0.tar.gz" | shasum -a 256 -c
    
    # Extract the installer
    tar xzf ./actions-runner-linux-x64-2.315.0.tar.gz

    # Create the runner and start the configuration experience
    ./config.sh --url https://github.com/twin-webdev/twin_front --token AZ6GK7ZVPH5FSANDZF5NJFTGD7XVE

    # Last step, run it in the background, press enter for default values
    ./run.sh

    # Interrupt the service with a keyboard interrup and Install the service
    sudo ./svc.sh install

    # Start the service
    sudo ./svc.sh start

    # Check the status of the service
    sudo ./svc.sh status
    ```

    Once the software is configured, you can start the CICD pipeline and deploy the service, there is one final configuration for nginx to use it as reverse proxy, make sure you do this after having initialized the Docker

- **Nginx as a reverse proxy**

    ```
    # Go to this path
    cd /etc/nginx/sites-enabled

    # Edit the deafult file, important to do it as root with sudo
    sudo nano default
    ```

    Paste the following inside that file:

    ```
    server {
        listen 80 default_server;
        listen [::]:80 default_server;

        server_name www.chat.twin4ever.com;

        location / {
                proxy_pass http://localhost:3000;
                proxy_set_header Host $host;
                proxy_set_header X-Real-IP $remote_addr;
                proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        }
    }
    ```

Now you can test that the application is accessible on the port 80 (HTTP) on the public IP or DNS.

## Dockerfile Explanation

Docker compose is being leverage to build the container, it needs to be executed from the root folder of the GitHub repository. This Docker Compose file defines a service named web-frontend for the web frontend component of the application. It specifies the build configuration, including the Dockerfile location and optional tags for the built image, and sets up port mapping to allow access to the service from the host machine.

### Docker Compose File:

**1. Version Declaration:**

`version: '3'`: Specifies the version of the Docker Compose file syntax being used. In this case, it's version 3.

**2. Service Definition:**

`services`: Indicates the start of the service definitions block, where you define the different components of your application.

**3. Web Frontend Service:**

`web-frontend`: Defines the service name for the web frontend component of the application.

**4. Build Configuration:**

`build`: Specifies the build configuration for the service.

`context`: ./: Sets the build context to the current directory (./). This is the directory where the Dockerfile and any other files needed for building the Docker image are located.

`dockerfile`: ./web/FrontendDockerfile: Specifies the path to the Dockerfile used for building the Docker image. In this case, it's located at ./web/FrontendDockerfile.

`tags`: ["twin-webdev/twin-web-frontend:latest"]: Optionally specifies tags for the built Docker image. In this case, it's tagging the image with twin-webdev/twin-web-frontend:latest.

**5. Port Mapping:**

`ports: ["3000:3000"]`: Maps port 3000 of the host machine to port 3000 of the container. This allows the web frontend service running inside the container to be accessible from the host machine at port 3000.

### Dockerfile

Located in the `/web` folder and by the name `FrontendDockerfile`. This Dockerfile sets up a multi-stage build process to build and package a Node.js application, then serves the built static files using the `serve` package inside a Docker container.

**1. Base Image Selection:**

`FROM node:20.11.1 as build`: Specifies the base image for the Docker container. In this case, it's the official Node.js image with version 20.11.1. Additionally, it sets an alias `build` for this stage.

**2. Setting Working Directory for Build Stage:**

`WORKDIR /shared`: Sets the working directory within the container to `/shared`.

**3. Copying Shared Files:**

`COPY ./shared/ ./`: Copies files from the local `./shared/` directory to the `/shared` directory inside the container.

**4. Changing Working Directory for Application:**

`WORKDIR /app`: Changes the working directory within the container to `/app`.

**5. Copying Package.json Files:**

`COPY ./web/package*.json ./`: Copies `package.json` and `package-lock.json` files from the local `./web/` directory to the current directory (`./`) inside the container.

**6. Installing Dependencies:**

`RUN npm install`: Installs Node.js dependencies based on the `package.json` files copied in the previous step.

**7. Copying Application Code:**

`COPY ./web .`: Copies the rest of the application source code from the local `./web/` directory to the current directory inside the container.

**8. Building the Application:**

`RUN npm run build`: Executes the build script defined in the `package.json` file to build the application.

**9. Setting Up Final Stage:**

`FROM node:20.11.1`: Specifies another stage in the Dockerfile, using the same base image as the build stage.

**10. Setting Working Directory for Final Stage:**

`WORKDIR /app`: Changes the working directory within the container to `/app`.

**11. Copying Build Artifacts from Build Stage:**

`COPY --from=build /app/build /app/build`: Copies the build artifacts (produced in the build stage) from `/app/build` in the build stage to `/app/build` in the final stage.

**12. Installing Serve Package:**

`RUN npm install -g serve`: Installs the `serve` package globally using npm. `serve` is a simple, zero-config HTTP server for serving static files.

**13. Exposing Port:**

`EXPOSE 3000`: Exposes port 3000 to allow connections to the application within the Docker container.

**14. Defining Command to Start the Application:**

`CMD ["serve", "-s", "build", "-l", "3000"]`: Specifies the default command to run when the container starts. It uses `serve` to serve the static files located in the `build` directory at port 3000 (`-s build -l 3000`).



## Twin Web App Frontend CI/CD Pipeline

The Twin Web App Frontend CI/CD pipeline automates the processes of building and deploying the frontend application using GitHub Actions. Leveraging continuous integration (CI) and continuous delivery (CD) practices, this pipeline ensures rapid and reliable delivery of updates to the Twin web application frontend.

### Workflow Triggers:

- **Manual Workflow Dispatch:**

    Users can manually trigger workflow runs with options to choose between continuous integration only or a complete workflow run.

### Jobs

- **Continuous Integration:**

    - Name: Continuous Integration

    - Runs on: Ubuntu latest (GitHub provided runner)

    - Steps:

        1. **Checkout GitHub Repository:**

            Utilizes the `actions/checkout` action to clone the GitHub repository.

        2. **Build Docker Image:**

            Executes a Docker Compose build command to build the Docker image for the web frontend application.

        3. **Login to ECR:**

            Uses the `docker/login-action` action to authenticate with the AWS Elastic Container Registry (ECR) using provided credentials.

        4. **Tag the Image:**

            Tags the built Docker image with the latest version and the ECR registry URL.

- **Continuous Delivery:**

    - Name: Continuous Delivery

    - Runs on: Self-hosted (The GitHub Runner needs to be configured in order for this step to work)

    - Condition: Runs only if the workflow input is set to `complete-workflow-run`.

    - Dependencies: Depends on the successful completion of the Continuous Integration job (previous step).

    - Steps:

        1. **Login to ECR:**

            Authenticates with the AWS ECR registry using provided credentials.

        2. **Pull Docker Image from Registry**

            Pulls the latest Docker image from the AWS ECR registry.

        3. **Stop and Remove Previous Container**

            Stops and removes the previous container if running.

        4. **Run Docker Container:**

            Runs a new Docker container using the pulled image, exposing port 3000 for the web frontend application.

- **Environment Variables:**

    Requires environment variables such as AWS ECR registry URL, AWS access key ID, and AWS secret access key to authenticate with the ECR registry.

    Access this link for the configuration, rememebr you need to be an "owner" of the twin-webdev organization: https://github.com/twin-webdev/twin_front/settings/secrets/actions

# Android CI/CD Pipeline Documentation

## Overview

This document provides an overview and explanation of the Continuous Integration/Continuous Deployment (CI/CD) pipeline designed for Android applications. The pipeline is configured using GitHub Actions for automating the build, testing, and deployment processes of Android applications.

## Workflow Structure

The workflow consists of two main jobs:

**1. Continuous Integration (CI):**

- Triggered manually with options for building the Android AAB or performing a complete build-and-deploy process.

- Executes various steps including setting up the environment, generating versioning information, building the Android release, signing the application, and uploading the artifact.

**2. Continuous Delivery (CD):**

- Triggered specifically on the `master` branch and when the b`uild-and-deploy` option is selected.

- Downloads the signed artifact from the CI job and deploys it to the Google Play Console for distribution.

## Detailed Workflow

### Continuous Integration (CI)

- **Checkout GitHub Repository:** Clones the GitHub repository to the runner machine.

- **Set up Java:** Configures the Java environment using Adoptium (formerly AdoptOpenJDK), specifying version 17.

- **Generate App Version Name:** Utilizes Git tags to generate a version name for the Android application.

- **Bump Version:** Updates the version code and name in the Android Gradle (`app/build.gradle`) configuration file.

- **Install npm dependencies:** Installs npm dependencies if any, primarily for React Native or similar projects.

- **Build Android Release:** Builds the Android release using Gradle.

- **Sign App - AAB:** Signs the Android App Bundle (AAB) with the provided signing key (`vakeystore`) and stores it securely.

### Continuous Delivery (CD)

- **Download Artifact:** Downloads the signed AAB artifact generated in the CI job.

- **Upload to Google Play Console:** Utilizes the Google Play Console API to upload the signed AAB to the designated track (e.g., alpha, beta, production) for distribution.

## Usage

### Triggering the Workflow

The workflow can be triggered in one way only:

1. **Manually:** By initiating a workflow dispatch with options to choose between building the Android APK or performing a complete build-and-deploy process.

### Secrets

Ensure the following secrets are properly configured in the GitHub repository settings:

- `SIGNING_KEY_BASE64`: Base64-encoded signing key, a key can be signed using `openssl base64 < some_signing_key.jks | tr -d '\n' | tee some_signing_key.jks.base64.txt`, the key must match the one uploaded to the Google Play Console.

- `ALIAS`: Alias for the signing key.

- `KEY_STORE_PASSWORD`: Password for the keystore.

- `KEY_PASSWORD`: Password for the key within the keystore.

- `GOOGLE_SERVICE_PLAY_CONSOLE`: Service account JSON for accessing the Google Play Console API.

# iOS CI/CD Pipeline Documentation

## Overview

The iOS CI/CD pipeline automates the process of building, and optionally deploying iOS applications. It is triggered manually through GitHub Actions' workflow dispatch feature, allowing users to choose between continuous integration only or a complete workflow run including deployment.

## Workflow

The pipeline consists of the following main job:

1. **Continuous Integration (CI):** Builds the iOS application, creates an IPA (iOS App Store Package), and uploads it as an artifact.

2. **Continuous Integration (CI):** TODO.

## Jobs

### Continuous Integration (CI)

- **Name:** Continuous Integration

- **Runs on:** macOS-latest

- **Condition:** Runs only on the master branch and when triggered with ios-ipa or build-and-deploy workflow options.

- **Steps:**

    1. **Checkout Repository:** Checks out the source code from the repository using the actions/checkout action.
    
    2. **Install Apple Certificate and Provisioning Profile:** Sets up the necessary certificates and provisioning profiles required for iOS app signing.

    3. **Install npm:** Sets up Node.js and installs npm dependencies using actions/setup-node.

    4. **Enable Corepack:** Enables Corepack, a tool for managing npm dependencies.

    5. **Install npm Dependencies:** Installs npm dependencies for the mobile application.

    6. **Install Cocoapod Dependencies:** Installs Cocoapod dependencies for the iOS application.

    7. **Build Archive:** Builds an Xcode archive of the iOS application.

    8. **Export IPA:** Exports the Xcode archive as an IPA file using provided export options.

    9. **Upload Application:** Uploads the generated IPA file as an artifact using actions/upload-artifact.

## Triggers

The pipeline is triggered manually by selecting one of the following workflow options:

- **`build-ios-ipa:`** Initiates continuous integration only.

- **`build-and-deploy:`** Initiates continuous integration and deployment.

## Secrets

The following secrets are required for the pipeline:

- `IOS_BUILD_CERTIFICATE_BASE64`: Base64-encoded Apple certificate for code signing.

- `IOS_P12_PASSWORD`: Password for the P12 certificate.

- `IOS_PROVISION_PROFILES_BASE64`: Base64-encoded provisioning profiles for code signing.

- `IOS_KEYCHAIN_PASSWORD`: Password for the temporary keychain used during code signing.

- `IOS_EXPORT_OPTIONS_PLIST`: Base64-encoded export options plist for exporting the IPA file.

## Artifact Retention

Generated IPA files are uploaded as artifacts and retained for 3 days.

## Notes

This pipeline was inspired by this article: https://www.andrewhoog.com/post/how-to-build-react-native-ios-app-with-github-actions-2023/ and this article: https://medium.com/@karaiskc/archive-and-export-ios-app-with-github-actions-b44f676e4bf9. They pretty much sum up what needs to be done to set up this pipeline. 