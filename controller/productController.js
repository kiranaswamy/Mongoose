let Product = require('../model/productModel');

exports.addProduct = (req,res)=>{
    const title = req.body.title;
    const price = req.body.price;
    const description = req.body.description;
    const imageUrl = req.body.imageUrl

    const product = new Product({
        title:title,price:price,description:description,imageUrl:imageUrl
    })
    product.save()
    .then(result=>{
        res.status(201).json({
            message:'Product added succsessfuly',
            product:result
        })
    }).catch(err=>{
        console.log(err)
        res.status(500).json({
            message:"failed to add product"
        })
    })
}

exports.getProducts = (req,res)=>{
    Product.find()
    .then(product=>{
       res.status(200).json(product)
    })
    .catch (err=>{
        res.status(500).json('failsed to fetch the products')
    })
}

exports.getProductById = (req,res)=>{
    const id = req.params.id;
    Product.findById(id)
    .then(product =>{
        if(!product){
        res.status(404).json('Product not found')
    }
    res.status(200).json(product)
    })
    .catch(err=>{
        res.status(500).json('Failed to fetch the product')
    })
}

exports.updateProduct= (req,res)=>{
    const id = req.params.id;
    const {title,price,description,imageUrl} = req.body;
    Product.findByIdAndUpdate(id,{title,price,description,imageUrl})
    .then(product =>{
        if(!product){
        return  res.status(404).json({message:'Product not found'})
    }
    res.status(200).json(product)
    })
    .catch(err=>{
        res.status(500).json({message:'Failed to update the product'})
    })
}

exports.deleteProduct= (req,res)=>{
    const id = req.params.id;
    Product.findByIdAndDelete(id)
    .then(product =>{
        if(!product){
        return  res.status(404).json({message:'Product not found'})
    }
    res.status(200).json({message:"product deleted succsefully"})
    })
    .catch(err=>{
        res.status(500).json({message:'Failed to delete the product'})
    })
}