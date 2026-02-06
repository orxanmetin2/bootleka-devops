Developer Push → GitLab CI/CD → Docker Build → Container Registry 
→ kubectl deploy → Kubernetes Cluster



#####**DevOps:**
- CI/CD: GitLab CI/CD
- Containerization: Docker
- Orchestration: Kubernetes
- Deployment: kubectl (direct deployment)
- Container Registry: GitLab Container Registry


#####Project Structure

bootdika-devops/
├── back_app/                   # Spring Boot backend
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
├── front_app/frontend/         # Next.js frontend
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── helm/
│   └── bootdika/              # Kubernetes manifests
│       ├── templates/
│       ├── Chart.yaml
│       └── values.yaml
└── .gitlab-ci.yml             # CI/CD pipeline


#####Deployment Workflow

1. **Developer pushes code** to GitLab main branch
2. **Build stage** compiles applications
3. **Docker images** built and tagged with commit SHA
4. **Images pushed** to GitLab Container Registry
5. **kubectl commands** update Kubernetes deployments
6. **Rolling update** performed automatically



#####Key Features

 Fully automated CI/CD pipeline  
 Multi-stage Docker builds for optimization  
 Image versioning with git commit SHA  
 Artifact caching for faster builds  
 Direct Kubernetes deployment with kubectl  
 Rolling update strategy  
 Automatic rollout status monitoring  
 Separate backend and frontend pipelines  

#####Pipeline Variables

Required GitLab CI/CD variables:
- `CI_REGISTRY`: GitLab Container Registry URL (auto-provided)
- `CI_REGISTRY_USER`: Registry username (auto-provided)
- `CI_REGISTRY_PASSWORD`: Registry password (auto-provided)
- `KUBECONFIG_CONTENT`: Base64-encoded kubeconfig file (user-provided)



