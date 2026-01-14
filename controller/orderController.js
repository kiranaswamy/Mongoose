const Cart = require('../model/cartModel');
const Order = require('../model/orderModel');

exports.placeOrder = async(req,res)=>{
    const {userId} = req.body;

    try{
        const cart = await Cart.findOne({userId});

        if(!cart || cart.item.length === 0){
            res.status(400).json({message:'Crat is Empty'})
        }
        const order = new Order({
            userId,
            item:cart>item,
            totalAmount:cart.totalAmount
        })
        await order.save();

        await Cart.findByIdandDelete({userId});
        res.status(201).json({message:'Order placed',order})
        }catch(err){
        res.status(500).json({message:"Order failed"})
    }

}

exports.getOrders = async (req, res) => {
  const { userId } = req.params;

  const orders = await Order.find({ userId });
  res.json(orders);
};
