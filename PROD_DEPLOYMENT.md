#### Sub-domain Migrations
- Migrate sub-domain chat.twin4ever.com for web frontend from Bluehost to AWS Route 53 and add SSL certificate.

```
- create host zone on aws rout53 for domain twin4ever.com
- migrate all DNS record from Bluehost to rout53
- update name server on Bluehost
- install nginx web server on twin_front instance. Nginx serves as a web server. Since our project runs in a Docker container on a specific port, we can’t configure HTTPS directly on that port. Therefore, we utilize Nginx as a reverse proxy to handle both HTTP and HTTPS protocols.
- configure nginx server with docker endpoint for http://www.chat.lyona.com/ and http://chat.lyona.com/
- using certbot nginx install ssl certificate on nginx for https protocol
- update aws ec2 security group with http and https port 
- update cd wth worker configuration to new twin_front server
- deploy setup with cicd
- test the production server
```

#### Establish a secure connection for web
- Support secure connection between backend server and frontend web server.
```
- debug code and update api endpoint with secure domain
- debug twin_server settings and update nginx proxy settings on twin_server
    location / {

        # Proxy pass requests to your backend server
        proxy_pass http://localhost:5080;

	proxy_http_version 1.1;
	proxy_set_header Upgrade $http_upgrade;
	proxy_set_header Connection "upgrade";

	proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

- create build and deployment
- test the production server
```


#### Establish a secure connection between backend server and mobile frontends
- Move Android and iOS mobile frontends to secure connection with the backend.
```
- debug code and update api endpoint with secure domain
- create build and deployment
- test the production server
```


