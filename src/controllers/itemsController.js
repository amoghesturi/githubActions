let items = [];
let nextId = 1;

const resetItems = () => {
  items = [];
  nextId = 1;
};

const getAllItems = (req, res) => {
  res.status(200).json(items);
};

const getItemById = (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.status(200).json(item);
};

const createItem = (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  const item = { id: nextId++, name };
  items.push(item);
  res.status(201).json(item);
};

const deleteItem = (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const deleted = items.splice(index, 1)[0];
  res.status(200).json(deleted);
};

module.exports = { getAllItems, getItemById, createItem, deleteItem, resetItems };
