async function getProductList()
{
    var response = await fetch("https://fakestoreapi.com/products",{method :'GET'});
    products     = await response.json();
    createProductCardHTML();
}

var products =[];

getProductList()




function createProductCardHTML()
{
var productListHtml ='<h5 class="text-center">Product Listing</h5>';

for (const product of products) 
    {

        productListHtml = productListHtml+'<div class="col-lg-3 col-md-4 col-sm-6 mb-3"><div class="card card-dtl">' ;
        productListHtml = productListHtml+'<img src="'+product.image+'" alt="Product Image" class="card-img-top card-image">';
        productListHtml = productListHtml+'<div class="card-body"><h5 class="card-title">'+product.title+'</h5> <h6 class="card-title text-danger">$ '+product.price+'</h6>';
        productListHtml = productListHtml+'<h6 class="card-title fw-bold category text-capitalize">'+product.category+'</h6>'

        shade=Number(product.rating.rate);
        unshaded=5-shade;
        productListHtml = productListHtml+'<div class="rating">';
        for(var i=1; i<=shade;i++)
            {
              productListHtml = productListHtml+'<i class="fas fa-star text-warning"></i>';     
            }
        for(var i=1; i<=unshaded;i++)
            {
              productListHtml = productListHtml+'<i class="far fa-star text-warning"></i>';     
            }
        productListHtml = productListHtml+'<span class="customer-count fw-bold p-3 text-success">'+ product.rating.count+'</span> </div>';
        productListHtml = productListHtml+'<p class="card-text">'+product.description+'</p></div></div></div>'
    
    }

console.log(productListHtml)
var divElement=document.getElementById('productListing');
divElement.innerHTML=productListHtml;
}










