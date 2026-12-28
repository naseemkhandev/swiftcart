import { publicMetadata } from "@/app/public-metadata";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = publicMetadata(
  "/privacy-policy",
  "Privacy Policy | SwiftCart Demo",
  "Learn how the SwiftCart demo handles sign-in, saved carts, delivery addresses, orders and Stripe checkout, and where to send privacy questions."
);

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="mx-auto my-10 max-w-3xl space-y-6 px-6 leading-relaxed text-neutral-700">
        <h1 className="text-center text-2xl uppercase lg:text-3xl">
          Privacy <span className="font-medium">Policy</span>
        </h1>
        <p>
          SwiftCart is a portfolio demo. You can browse the catalog without
          signing in. Use sample delivery details when testing the store and
          avoid entering real payment information.
        </p>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Sign-in and saved carts</h2>
          <p>
            SwiftCart uses Clerk for sign-in. The store saves your account ID,
            name, email address and profile image URL in MongoDB. Inngest
            processes Clerk events to keep account records in sync. When you
            sign in, the store can save product IDs and quantities with your
            account to restore your cart on a later visit.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Addresses and orders</h2>
          <p>
            Saving a delivery address stores the recipient’s name, email,
            phone number, street, city, state and postal code with your account.
            An order links the address to the items, quantities, amount and
            payment status. You can review orders in My Orders. The seller
            dashboard can also display orders and delivery details.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Online payment</h2>
          <p>
            If you choose Stripe checkout, SwiftCart sends Stripe the product
            names, image links, prices, quantities, order ID and account ID
            to start a payment session. You enter payment details on Stripe’s
            checkout page. SwiftCart uses payment notifications to update the
            order and clear the cart after payment.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Privacy questions</h2>
          <p>
            For questions about your demo account or a saved order, email{" "}
            <a className="break-words underline" href="mailto:devnaseemkhan@gmail.com">
              devnaseemkhan@gmail.com
            </a>. Leave passwords and card details out of your message.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
