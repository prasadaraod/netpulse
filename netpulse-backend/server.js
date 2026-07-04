const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Mock DB with Nested Object Structures (Tests Shallow vs Deep Copy)
let deviceConfig = {
    id: "dev-9921",
    model: "Cisco Catalyst 9300",
    status: "Active",
    networkSettings: {
        ipAddress: "192.168.1.1",
        subnet: "255.255.255.0",
        vlanConfig: { id: 10, name: "Admin_VLAN" }
    }
};

// Middleware: Simulation of Authentication / Authorization
app.use((req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: "Authentication Failed: Token Missing" });
    }
    if (authHeader !== 'Bearer simulated-b64-jwt-token') {
        return res.status(403).json({ message: "Authorization Failed: Invalid Permissions" });
    }
    next();
});

// APIs
app.get('/api/device-config', (req, res) => res.json(deviceConfig));

app.post('/api/device-config', (req, res) => {
    deviceConfig = req.body;
    res.json({ message: "Configuration updated successfully!", data: deviceConfig });
});

app.get('/api/search-logs', (req, res) => {
    const keyword = req.query.q || '';
    const mockLogs = [
        "Port 23 status changed to UP",
        "High CPU utilization detected on core switch",
        "VLAN 10 configuration updated by admin",
        "Firewall dropped packet from unauthorized IP"
    ];
    const filtered = mockLogs.filter(log => log.toLowerCase().includes(keyword.toLowerCase()));
    res.json(filtered);
});

app.listen(PORT, () => console.log(`Backend network mockup server running on port ${PORT}`));