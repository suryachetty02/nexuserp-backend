class HealthService {
  public getHealthStatus() {
    return {
      success: true,
      message: "NexusERP API is running successfully.",
      version: "1.0.0",
      timestamp: new Date().toISOString(),
    };
  }
}

export default new HealthService();