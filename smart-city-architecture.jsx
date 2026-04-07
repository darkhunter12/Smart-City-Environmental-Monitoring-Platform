import React, { useState } from 'react';
import { Database, Cloud, Zap, Activity, Bell, BarChart3, Server, Wifi, Shield, Box } from 'lucide-react';

const ArchitectureDiagram = () => {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const components = {
    'API Gateway': {
      icon: Shield,
      color: 'bg-blue-500',
      description: 'Single entry point for all API requests. Handles authentication, rate limiting, and routing.',
      tech: 'Kong/NGINX + JWT Auth'
    },
    'Sensor Service': {
      icon: Wifi,
      color: 'bg-green-500',
      description: 'Manages IoT sensor registration, configuration, and health monitoring.',
      tech: 'Node.js + MongoDB'
    },
    'Data Ingestion': {
      icon: Zap,
      color: 'bg-yellow-500',
      description: 'Receives real-time sensor data streams via MQTT/HTTP webhooks.',
      tech: 'Apache Kafka + Kafka Connect'
    },
    'Processing Pipeline': {
      icon: Activity,
      color: 'bg-purple-500',
      description: 'Cleanses, validates, and enriches sensor data. Performs aggregations and calculations.',
      tech: 'Apache Flink/Spark Streaming'
    },
    'Analytics Service': {
      icon: BarChart3,
      color: 'bg-indigo-500',
      description: 'Runs ML models for predictions, anomaly detection, and trend analysis.',
      tech: 'Python + TensorFlow + FastAPI'
    },
    'Alert Service': {
      icon: Bell,
      color: 'bg-red-500',
      description: 'Monitors thresholds and sends notifications via email/SMS/webhooks.',
      tech: 'Go + Redis Pub/Sub'
    },
    'Public API': {
      icon: Server,
      color: 'bg-teal-500',
      description: 'RESTful and GraphQL APIs for developers and third-party integrations.',
      tech: 'GraphQL (Apollo) + REST'
    },
    'Time-Series DB': {
      icon: Database,
      color: 'bg-orange-500',
      description: 'Stores sensor readings with high write throughput and efficient time-based queries.',
      tech: 'TimescaleDB/InfluxDB'
    },
    'Data Lake': {
      icon: Cloud,
      color: 'bg-cyan-500',
      description: 'Long-term storage for historical data and batch analytics.',
      tech: 'AWS S3 + Parquet'
    },
    'Cache Layer': {
      icon: Box,
      color: 'bg-pink-500',
      description: 'Caches frequently accessed data and API responses.',
      tech: 'Redis Cluster'
    }
  };

  const layers = [
    {
      name: 'Edge Layer',
      components: ['API Gateway', 'Public API']
    },
    {
      name: 'Microservices Layer',
      components: ['Sensor Service', 'Analytics Service', 'Alert Service']
    },
    {
      name: 'Data Pipeline Layer',
      components: ['Data Ingestion', 'Processing Pipeline']
    },
    {
      name: 'Storage Layer',
      components: ['Time-Series DB', 'Data Lake', 'Cache Layer']
    }
  ];

  const dataFlows = [
    { from: 'IoT Sensors', to: 'Data Ingestion', label: 'MQTT/HTTP' },
    { from: 'Data Ingestion', to: 'Processing Pipeline', label: 'Kafka Topics' },
    { from: 'Processing Pipeline', to: 'Time-Series DB', label: 'Processed Data' },
    { from: 'Processing Pipeline', to: 'Data Lake', label: 'Raw + Processed' },
    { from: 'Processing Pipeline', to: 'Alert Service', label: 'Events' },
    { from: 'Analytics Service', to: 'Time-Series DB', label: 'Read Data' },
    { from: 'Public API', to: 'Cache Layer', label: 'Read/Write' }
  ];

  const ComponentCard = ({ name, info }) => {
    const Icon = info.icon;
    const isSelected = selectedComponent === name;
    
    return (
      <div
        onClick={() => setSelectedComponent(isSelected ? null : name)}
        className={`${info.color} text-white p-4 rounded-lg cursor-pointer transition-all transform hover:scale-105 ${
          isSelected ? 'ring-4 ring-white shadow-2xl scale-105' : 'shadow-lg'
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          <Icon size={20} />
          <div className="font-semibold text-sm">{name}</div>
        </div>
        {isSelected && (
          <div className="mt-3 text-xs space-y-2 bg-white bg-opacity-20 p-2 rounded">
            <p className="leading-relaxed">{info.description}</p>
            <p className="font-semibold">Tech: {info.tech}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Smart City Environmental Monitoring Platform
        </h1>
        <p className="text-slate-600">Microservices Architecture + Data Pipeline + API Service</p>
        <p className="text-sm text-slate-500 mt-2">Click any component to see details</p>
      </div>

      <div className="space-y-6">
        {/* IoT Sensors - External */}
        <div className="bg-gradient-to-r from-emerald-100 to-emerald-50 border-2 border-emerald-300 rounded-lg p-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold">
              <Wifi size={24} />
              <span>IoT Sensors Across City</span>
            </div>
            <p className="text-xs text-emerald-600 mt-1">
              Air Quality • Noise • Temperature • Humidity • Traffic Flow
            </p>
          </div>
        </div>

        {layers.map((layer, idx) => (
          <div key={idx} className="space-y-3">
            <h2 className="text-lg font-bold text-slate-700 border-b-2 border-slate-300 pb-1">
              {layer.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {layer.components.map((compName) => (
                <ComponentCard key={compName} name={compName} info={components[compName]} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Key Data Flows</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {dataFlows.map((flow, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-slate-700">{flow.from}</span>
              <span className="text-slate-400">→</span>
              <span className="font-semibold text-slate-700">{flow.to}</span>
              <span className="text-xs text-slate-500 ml-auto">({flow.label})</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Architecture Highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h3 className="font-semibold text-indigo-700 mb-2">Scalability</h3>
            <ul className="space-y-1 text-slate-600">
              <li>• Horizontal scaling of microservices</li>
              <li>• Kafka partitioning for parallel processing</li>
              <li>• TimescaleDB sharding for time-series data</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-indigo-700 mb-2">Reliability</h3>
            <ul className="space-y-1 text-slate-600">
              <li>• Event-driven architecture with Kafka</li>
              <li>• Service mesh for resilience (Istio)</li>
              <li>• Multi-region data replication</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-indigo-700 mb-2">Real-Time Processing</h3>
            <ul className="space-y-1 text-slate-600">
              <li>• Stream processing with Apache Flink</li>
              <li>• Sub-second alerting latency</li>
              <li>• WebSocket for live dashboard updates</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-indigo-700 mb-2">API Features</h3>
            <ul className="space-y-1 text-slate-600">
              <li>• RESTful + GraphQL endpoints</li>
              <li>• OpenAPI/Swagger documentation</li>
              <li>• Rate limiting and API key management</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
        <h3 className="font-semibold text-amber-800 mb-2">Deployment Strategy</h3>
        <p className="text-sm text-amber-700">
          Kubernetes for orchestration • Docker containers • CI/CD with GitHub Actions • 
          Infrastructure as Code (Terraform) • Multi-environment setup (dev/staging/prod)
        </p>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
