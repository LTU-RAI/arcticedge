# ArcticEdge

This document explains how to set up the ArcticEdge project on your system.

## Prerequisites

Before starting, ensure you have the docker installed on your system

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/arcticedge.git
```

### 2. Move into the Project Directory

```bash
cd arcticedge
```

### 3. Start All Services

```bash
docker compose up -d
```

## 4. Verify Everything is Running

```bash
docker ps
```

You should see all containers in Up state.

| Service       | Container Port | Host Port | URL                                            |
| ------------- | -------------- | --------- | ---------------------------------------------- |
| Node-RED NKCC | 1880           | 1881      | [http://localhost:1881](http://localhost:1881) |
| Node-RED LTU  | 1880           | 1882      | [http://localhost:1882](http://localhost:1882) |
| Odoo          | 8069           | 8071      | [http://localhost:8071](http://localhost:8071) |

# Database Restore (IMPORTANT)

This section will be added soon.

Currently, after starting the containers, you must restore the database manually.
