const Product= require('../model/productModel');
const Cart = require('../model/cartModel');

exports.addtoCart = async(req,res)=>{
    const {userId,productId} = req.body;
    try{
        const product = await Product.findById(productId);
        if(!product){
            return res.status(404).json({message:'Product not found'})
        }
        let cart = await Cart.findOne({userId});

        if(!cart){
            cart = new Cart({userId,item:[],totlaAmount:0})
        }
        const index = cart.item.findIndex(item=>item.productId.toString() === productId
    );
        if(index >= 0){
            cart.item[index].quantity += 1
    }else{
        cart.item.push({productId,quantity:1})
    }
    cart.totalAmount += product.price
    await cart.save();
    res.status(200).json(cart)
    }catch(err){
        res.status(500).json({message:'Failed to add cart'})
    }
}

exports.getCart = async (req, res) => {
  const { userId } = req.params;

  try {
    const cart = await Cart.findOne({ userId }).populate('items.productId');
    if (!cart)
      return res.status(404).json({ message: 'Cart not found' });

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch cart' });
  }
};

exports.updateCartItem = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart)
      return res.status(404).json({ message: 'Cart not found' });

    const item = cart.items.find(
      item => item.productId.toString() === productId
    );

    if (!item)
      return res.status(404).json({ message: 'Item not found in cart' });

    item.quantity = quantity;

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update cart' });
  }
};

exports.removeFromCart = async (req, res) => {
  const { userId, productId } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart)
      return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();
    res.status(200).json({ message: 'Item removed', cart });
  } catch (err) {
    res.status(500).json({ message: 'Failed to remove item' });
  }
};
