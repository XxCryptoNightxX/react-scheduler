import React, { useState } from 'react';
import { expect } from 'storybook/test';
import { cad, componentExample } from './examples/ComponentExample.jsx';

const repo = 'https://github.com/XxCryptoNightxX/jungle-rails/blob/master/app/views/';
const product = { name: 'Terracotta Monstera', price: 4499 };
const productPhoto = 'https://raw.githubusercontent.com/XxCryptoNightxX/jungle-rails/74de8143adecb8e7bcc982af4d51e0bd0e15867d/db/seed_assets/catalog-terracotta-monstera.jpg';
const productSource = { implementation: repo + 'products/_product.html.erb' };

export default {
  id: 'components-jungle-rails',
  title: 'Components/Jungle Rails',
  decorators: [componentExample],
};

function Filter() {
  const [category, setCategory] = useState('All categories');
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      setCategory(new FormData(event.currentTarget).get('category'));
    }}>
      <label>Category
        <select name="category">
          {['All categories', 'Apparel', 'Electronics', 'Furniture', 'Plants'].map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <button type="submit">Filter</button>
      <p role="status">Showing {category}.</p>
    </form>
  );
}

export const CategoryFilter = { render: Filter, parameters: { implementation: repo + 'products/index.html.erb' } };

function ProductCardExample({ inStock = true }) {
  const [added, setAdded] = useState(false);
  return (
    <article>
      <img src={productPhoto} alt="Monstera in a terracotta pot" />
      <h2>{product.name}</h2>
      <p>{cad(product.price)}</p>
      {inStock
        ? <button type="button" onClick={() => setAdded(true)}>Add to cart</button>
        : <p className="component-highlight">Sold out</p>}
      {added && <p role="status">Added to the sample cart.</p>}
    </article>
  );
}

export const ProductCard = { render: ProductCardExample, parameters: productSource };
export const SoldOutCard = { render: ProductCardExample, args: { inStock: false }, parameters: productSource };

function CartLine() {
  const [quantity, setQuantity] = useState(1);
  return (
    <section aria-label="Cart item">
      <h2>{product.name}</h2>
      <p>{cad(product.price)} each</p>
      <div className="component-actions">
        <button type="button" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>Reduce quantity</button>
        <span>Quantity {quantity}</span>
        <button type="button" onClick={() => setQuantity(quantity + 1)}>Increase quantity</button>
      </div>
      <p role="status">Subtotal {cad(product.price * quantity)}</p>
    </section>
  );
}

export const CartItem = {
  render: CartLine,
  parameters: { implementation: repo + 'carts/show.html.erb' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase quantity' }));
    await expect(canvas.getByText('Quantity 2')).toBeVisible();
    await expect(canvas.getByRole('status')).toHaveTextContent(cad(product.price * 2));
  },
};

function CheckoutExample() {
  const [complete, setComplete] = useState(false);
  return (
    <section>
      <h2>Checkout</h2>
      <p>1 item · {cad(product.price)}</p>
      <button type="button" disabled={complete} onClick={() => setComplete(true)}>Place demo order</button>
      {complete && <p role="status">Sample order placed.</p>}
    </section>
  );
}

export const DemoCheckout = { render: CheckoutExample, parameters: { implementation: repo + 'carts/show.html.erb' } };

export const OrderReceipt = {
  render: () => (
    <section>
      <h2>Order receipt</h2>
      <dl className="component-pairs">
        <dt>Status</dt><dd>Demo order</dd>
        <dt>{product.name} × 1</dt><dd>{cad(product.price)}</dd>
        <dt>Total</dt><dd>{cad(product.price)}</dd>
      </dl>
    </section>
  ),
  parameters: { implementation: repo + 'orders/show.html.erb' },
};
