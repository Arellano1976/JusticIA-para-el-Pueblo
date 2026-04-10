import Stripe from 'stripe';

function createStripeClient(): Stripe {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    typescript: true,
  });
}

let _stripe: Stripe | undefined;

export const stripe = new Proxy({} as Stripe, {
  get(_target, prop, receiver) {
    if (!_stripe) {
      _stripe = createStripeClient();
    }
    return Reflect.get(_stripe, prop, receiver);
  },
});
