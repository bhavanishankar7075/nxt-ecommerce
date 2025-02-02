import { Component } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import Home from './components/Home';
import Products from './components/Products';
import ProductItemDetails from './components/ProductItemDetails';
import Cart from './components/Cart';
import NotFound from './components/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import CartContext from './context/CartContext';

import './App.css';

class App extends Component { 
  state = {
    cartList: [],
  };

  addCartItem = (product) => {
    const { cartList } = this.state;
    const existingProduct = cartList.find((item) => item.id === product.id);
    if (existingProduct) {
      const updatedProductList = cartList.map((item) => {
        if (item.id === product.id) {
          const updatedQuantity = item.quantity + product.quantity;
          return { ...product, quantity: updatedQuantity };
        }
        return item;
      });
      this.setState({ cartList: updatedProductList });
    } else {
      this.setState((prevState) => ({ cartList: [...prevState.cartList, product] }));
    }
  };

  removeAllCartItems = () => {
    this.setState({ cartList: [] });
  };

  removeCartItem = (id) => {
    const { cartList } = this.state;
    const updatedProductList = cartList.filter((item) => item.id !== id);
    this.setState({ cartList: updatedProductList });
  };

  incrementCartItemQuantity = (id) => {
    const { cartList } = this.state;
    const updateQuantityProduct = cartList.find((item) => item.id === id);

    const updatedProductList = cartList.map((item) => {
      if (item.id === updateQuantityProduct.id) {
        const updatedQuantity = 1 + updateQuantityProduct.quantity;
        return { ...updateQuantityProduct, quantity: updatedQuantity };
      }
      return item;
    });
    this.setState({ cartList: updatedProductList });
  };

  decrementCartItemQuantity = (id) => {
    const { cartList } = this.state;
    const updateQuantityProduct = cartList.find((item) => item.id === id);

    if (updateQuantityProduct.quantity > 1) {
      const updatedProductList = cartList.map((item) => {
        if (item.id === updateQuantityProduct.id) {
          const updatedQuantity = updateQuantityProduct.quantity - 1;
          return { ...updateQuantityProduct, quantity: updatedQuantity };
        }
        return item;
      });
      this.setState({ cartList: updatedProductList });
    } else {
      this.removeCartItem(id);
    }
  };

  render() {
    const { cartList } = this.state;

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >

        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path="/products/:id" element={<ProtectedRoute><ProductItemDetails /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/not-found" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/not-found" />} />
        </Routes>
      </CartContext.Provider>
    );
  }
}

export default App;



















































































































/* import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  //   TODO: Update the code here to implement addCartItem
  addCartItem = product => {
    const {cartList} = this.state
    const existingProduct = cartList.find(item => item.id === product.id)
    if (existingProduct) {
      const updatedProductList = cartList.map(item => {
        if (item.id === product.id) {
          const updatedQuantity = item.quantity + product.quantity
          return {...product, quantity: updatedQuantity}
        }
        return item
      })
      this.setState({cartList: updatedProductList})
    } else {
      this.setState(prevState => ({cartList: [...prevState.cartList, product]}))
    }

    //   TODO: Add your code for remove all cart items, increment cart item quantity, decrement cart item quantity, remove cart item
  }

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  removeCartItem = id => {
    const {cartList} = this.state
    const updatedProductList = cartList.filter(item => item.id !== id)
    this.setState({cartList: updatedProductList})
  }

  incrementCartItemQuantity = id => {
    const {cartList} = this.state
    const updateQuantityProduct = cartList.find(item => item.id === id)

    const updatedProductList = cartList.map(item => {
      if (item.id === updateQuantityProduct.id) {
        const updatedQuantity = 1 + updateQuantityProduct.quantity
        return {...updateQuantityProduct, quantity: updatedQuantity}
      }
      return item
    })
    this.setState({cartList: updatedProductList})
  }

  decrementCartItemQuantity = id => {
    const {cartList} = this.state
    const updateQuantityProduct = cartList.find(item => item.id === id)

    if (updateQuantityProduct.quantity > 1) {
      const updatedProductList = cartList.map(item => {
        if (item.id === updateQuantityProduct.id) {
          const updatedQuantity = updateQuantityProduct.quantity - 1
          return {...updateQuantityProduct, quantity: updatedQuantity}
        }
        return item
      })
      this.setState({cartList: updatedProductList})
    } else {
      this.removeCartItem(id)
    }
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App */

