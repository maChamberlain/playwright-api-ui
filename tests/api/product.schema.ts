import { expect } from '../../fixtures';

/** The shape every product returned by the API should have. */
export const productSchema = {
  id: expect.any(Number),
  name: expect.any(String),
  price: expect.stringMatching(/^Rs\. \d+$/),
  brand: expect.any(String),
  category: {
    usertype: { usertype: expect.any(String) },
    category: expect.any(String),
  },
};
