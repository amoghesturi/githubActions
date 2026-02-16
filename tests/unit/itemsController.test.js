const {
  getAllItems,
  getItemById,
  createItem,
  deleteItem,
  resetItems,
} = require('../../src/controllers/itemsController');

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

beforeEach(() => {
  resetItems();
});

describe('getAllItems', () => {
  it('should return empty array initially', () => {
    const res = mockRes();
    getAllItems({}, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([]);
  });
});

describe('createItem', () => {
  it('should create an item and return 201', () => {
    const req = { body: { name: 'Test Item' } };
    const res = mockRes();
    createItem(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ id: 1, name: 'Test Item' });
  });

  it('should return 400 if name is missing', () => {
    const req = { body: {} };
    const res = mockRes();
    createItem(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Name is required' });
  });
});

describe('getItemById', () => {
  it('should return an item by id', () => {
    const createRes = mockRes();
    createItem({ body: { name: 'Item 1' } }, createRes);

    const res = mockRes();
    getItemById({ params: { id: '1' } }, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: 1, name: 'Item 1' });
  });

  it('should return 404 for non-existent item', () => {
    const res = mockRes();
    getItemById({ params: { id: '999' } }, res);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Item not found' });
  });
});

describe('deleteItem', () => {
  it('should delete an existing item', () => {
    const createRes = mockRes();
    createItem({ body: { name: 'Item 1' } }, createRes);

    const res = mockRes();
    deleteItem({ params: { id: '1' } }, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: 1, name: 'Item 1' });
  });

  it('should return 404 when deleting non-existent item', () => {
    const res = mockRes();
    deleteItem({ params: { id: '999' } }, res);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Item not found' });
  });
});
