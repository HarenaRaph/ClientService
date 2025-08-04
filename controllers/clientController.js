const Client = require('../models/Client');

// CREATE
exports.createClient = async (req, res) => {
    try{
        const client = await Client.create(req.body);
        res.status(201).json(client);
    }catch(err){
        res.status(400).json({ error: err.message});
    }
};

//READ ALL
exports.getAllClients = async (req, res) => {
    const clients = await Client.find();
    res.json(clients);
}

//READ ONE
exports.getClient = async (req, res) => {
    try{
        const client = await Client.findById(req.params.id);
        if(!client) return res.status(404).json({ message: 'Client non trouvé'});
        res.json(client);
    }catch(err){
        res.status(400).json({ error: err.message });
    }
}

//UPDATE
exports.updateClient = async (req, res) => {
    try{
        const client = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true});
        if (!client) return res.status(404).json({ message: 'Client non trouvé'});
        res.json(client);
    }catch(err){
        res.status(400).json({ error: err.message });
    }
}

//DELETE
exports.deleteClient = async (req, res) => {
    try{
        const client = await Client.findByIdAndDelete(req.params.id);
        if (!client) return res.status(404).json({ message: 'Client non trouvé' });
        res.json({ message: 'Client supprimé'});
    }catch(err){
        res.status(400).json({ error: err.message});
    }
}