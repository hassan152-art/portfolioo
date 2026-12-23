// The reasoning behind each project, with the piece of code that solves its hardest problem.
// Excerpts come from the projects' own repositories; "…" marks what is left out, and some lines are wrapped to fit.
const file = (repo, path) => `https://github.com/hassan152-art/${repo}/blob/HEAD/${path}`;

export const caseStudies = {
  furshield: {
    problem:
      'A pet’s history tends to be scattered between a vaccination card, the vet’s own notes and whatever the shelter wrote down. FurShield keeps it in one record and shows each person only the part that concerns them.',
    solved: {
      title: 'One treatment, written once',
      summary: 'A vet’s entry appears on the appointment and on the owner’s health timeline.',
      text: 'The vet needs the treatment on the appointment, and the owner needs it on the pet’s health timeline. One endpoint first checks that this vet owns the appointment, then writes both, so nobody types it twice.',
      file: 'appointmentController.js',
      href: file('FurShield-complete', 'server/src/controllers/appointmentController.js'),
      code: `if (String(appointment.veterinarian) !== String(req.user._id)) {
  return fail(res, "Only the assigned veterinarian …", 403);
}
…
appointment.notes = summary;
if (appointment.status === "confirmed") {
  appointment.status = "completed";
}
await appointment.save();

const record = await HealthRecord.create({
  pet: appointment.pet,
  veterinarian: req.user._id,
  type: "treatment",
  …
});`,
    },
    gallery: [
      { src: '/work/furshield-health.webp', caption: 'The owner’s view: a treatment logged by the vet, on the pet’s timeline' },
      { src: '/work/furshield-vet.webp', caption: 'The vet’s view: appointments to confirm, log or complete' },
    ],
  },
  eventsphere: {
    problem:
      'When a college event fills up, the list of who is next usually lives in someone’s chat history. EventSphere keeps the seats, the waitlist and the approvals in one system, so a free seat never goes to waste.',
    solved: {
      title: 'A cancelled seat finds its next owner',
      summary: 'Cancelling promotes the first person on the waitlist and notifies them.',
      text: 'Cancelling a confirmed place releases the seat, finds whoever has waited longest, confirms them and sends a notification. The organiser doesn’t have to do anything.',
      file: 'registrationController.js',
      code: `const nextInLine = await Registration
  .findOne({ event: event._id, status: 'Waitlisted' })
  .sort('waitlistPosition');

if (nextInLine) {
  nextInLine.status = 'Confirmed';
  nextInLine.waitlistPosition = null;
  await nextInLine.save();
  await Event.updateOne(
    { _id: event._id },
    { $inc: { seatsRemaining: -1 } }
  );

  await Notification.create({
    recipient: nextInLine.student,
    type: 'Waitlist Promotion',
    title: "You're off the waitlist!",
    …
  });
}`,
    },
    gallery: [
      { src: '/work/eventsphere-tickets.webp', caption: 'The student’s view: registrations, with a PDF ticket and QR pass once approved' },
      { src: '/work/eventsphere-organiser.webp', caption: 'The organiser’s view: sign-ups, attendance and QR check-in' },
    ],
  },
  scholarledger: {
    problem:
      'A school office takes fees at a busy counter, often from one parent for several children. The balance on screen has to be right every time, and the receipt has to match it.',
    solved: {
      title: 'Two clerks, one invoice',
      summary: 'Two payments at the same moment can’t overpay the same invoice.',
      text: 'If two people take a payment for the same invoice at once, checking the balance first and saving afterwards lets both through. Here the check is part of the update itself: MongoDB only applies the payment if enough balance is still left. The second clerk is asked to refresh. The receipt is saved in the same transaction.',
      file: 'server/app.ts',
      href: file('scholarledger', 'server/app.ts'),
      code: `await d.invoices.findOneAndUpdate(
  {
    id: invoice.id,
    remainingBalance: { $gte: numericAmount },
  },
  [
    {
      $set: {
        paidAmount: { $add: ['$paidAmount', numericAmount] },
      },
    },
    …
  ],
  { returnDocument: 'after', session, … }
)
…
if (!updated) {
  throw new PaymentConflictError(…);
}`,    },
    gallery: [
      { src: '/work/scholarledger-invoice.webp', caption: 'Raising a monthly invoice, with every balance below it' },
      { src: '/work/scholarledger-receipts.webp', caption: 'Every payment keeps a numbered, printable receipt' },
    ],
  },
  weatherboard: {
    problem:
      'Free weather APIs run out of quota, reject new keys and go down. The brief asked for OpenWeatherMap, and I didn’t want the page to be empty on the day it stopped answering.',
    solved: {
      title: 'Still useful when the API fails',
      summary: 'A second source takes over, and the page says so.',
      text: 'If the main provider fails, the app asks a second one and tells the visitor why. Both answers are converted to the same shape first, so the interface never needs to know where the data came from.',
      file: 'src/lib/api.js',
      href: file('weatherboard', 'weatherboard/src/lib/api.js'),
      code: `try {
  return await fromOWM(city, signal);
} catch (e) {
  if (isAbort(e) || e.kind === 'offline') throw e;
  const result = await fromOpenMeteo(city, signal);
  result.fallbackReason =
    describeError(e, 'OpenWeatherMap').title;
  return result;
}`,
    },
  },
  'hooriya-arts-pos': {
    problem:
      'In a clothing shop, “one kurta” is really a dozen items: every size in every colour. If the till only counts kurtas, it will happily sell a medium that isn’t there.',
    solved: {
      title: 'The last medium can only be sold once',
      summary: 'Stock can’t drop below zero, even with two tills selling at once.',
      text: 'The stock check and the deduction are one database operation, so two cashiers can’t both sell the last piece. Every change also leaves a movement record with who, when and why. If a sale fails halfway, the stock that was taken is put back.',
      file: 'inventoryService.js',
      href: file('hooriya-arts-pos', 'server/src/services/inventoryService.js'),
      code: `const filter = { _id: variantId };
if (qtyChange < 0) {
  filter.stockQuantity = { $gte: -qtyChange };
}

const before = await ProductVariant.findOneAndUpdate(
  filter,
  { $inc: { stockQuantity: qtyChange } },
  { new: false }
).populate('productId');
…
const movement = await StockMovement.create({
  variantId: before._id,
  qtyChange,
  previousStock,
  newStock,
  …
});`,
    },
    gallery: [
      { src: '/work/pos-checkout.webp', caption: 'Checkout: scan or search, and each size and colour shows its own stock' },
      { src: '/work/pos-stock.webp', caption: 'Stock by size and colour, with low-stock warnings' },
      { src: '/work/pos-register.webp', caption: 'Cash register: what the drawer should hold at the end of a shift' },
      { src: '/work/pos-sales.webp', caption: 'Sales history, with invoices to print or void' },
    ],
  },
  'market-link': {
    problem:
      'A shopper fills one basket, but the tomatoes and the honey come from two different stalls. Each farmer needs an order of their own to prepare and hand over.',
    solved: {
      title: 'One basket, several farmers',
      summary: 'A mixed basket is split into one pre-order for each stall.',
      text: 'Checkout groups the basket by farmer and creates a separate pre-order for each one, with its own pickup code. Stock is reserved when the order is placed, so it can’t be promised to someone else before pickup.',
      file: 'orderController.js',
      href: file('MarketLink', 'backend/src/controllers/orderController.js'),
      code: `for (const item of items) {
  …
  if (!farmerGroups[fId]) {
    farmerGroups[fId] = {
      farmer_id: fId, market_id: mId, items: [],
    };
  }

  farmerGroups[fId].items.push({
    product_id: pId,
    name: product.name,
    price: product.price,
    quantity: item.quantity,
    unit: product.unit
  });
}`,
    },
  },
};
