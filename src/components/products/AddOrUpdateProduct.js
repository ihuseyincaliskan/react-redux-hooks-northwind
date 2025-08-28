import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { getCategories } from '../../redux/actions/categoryActions';
import { saveProduct } from '../../redux/actions/productActions';
import ProductDetail from './ProductDetail';
import { useNavigate, useParams } from 'react-router-dom';

function AddOrUpdateProduct({
  products,
  categories,
  getProducts,
  getCategories,
  saveProduct,
  ...props
}) {
  const [product, setProduct] = useState({ ...props.product });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (categories.length === 0) {
      getCategories();
    }

    setProduct({ ...props.product });
  }, [props.product]);

  function handleChange(event) {
    const { name, value } = event.target;

    setProduct((previousProduct) => ({
      ...previousProduct,
      [name]: name === 'categoryId' ? parseInt(value, 10) : value,
    }));

    validate(name, value);
  }

  function validate(name, value) {
    if (name === 'productName' && value === '') {
      setErrors((previousErors) => ({
        ...previousErors,
        productName: 'Please enter a product name!',
      }));
    } else {
      setErrors((previousErors) => ({
        ...previousErors,
        productName: '',
      }));
    }
  }

  const navigate = useNavigate();
  function handleSave(event) {
    event.preventDefault();

    saveProduct(product).then(() => {
      navigate('/');
    });
  }

  return (
    <ProductDetail
      product={product}
      categories={categories}
      onChange={handleChange}
      onSave={handleSave}
      errors={errors}
    ></ProductDetail>
  );
}

export function getProductById(products, productId) {
  let product = products.find((product) => product.id === productId) || null;

  return product;
}

function GetParams() {
  return useParams();
}

function mapStateToProps(state) {
  const { productId } = GetParams();

  const product =
    productId && state.productListReducer.length > 0
      ? getProductById(state.productListReducer, productId)
      : {};

  return {
    product,
    products: state.productListReducer,
    categories: state.categoryListReducer,
  };
}

const mapDispathToProps = {
  getCategories,
  saveProduct,
};

export default connect(mapStateToProps, mapDispathToProps)(AddOrUpdateProduct);
