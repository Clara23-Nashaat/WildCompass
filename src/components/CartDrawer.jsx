function CartDrawer({
  isOpen,
  onClose,
  items,
  totalAmount,
  onAddItem,
  onRemoveItem,
  onRemoveAllItem,
  budget = null,
  onCheckout
}) {
  if (!isOpen) return null;

  const hasChosenBudget = budget !== null && budget !== "";
  const isOnBudget = hasChosenBudget && totalAmount <= Number(budget);

  const groupedItems = items.reduce((acc, item) => {
    const key = item.id ?? item.name;
    const existing = acc.find((entry) => entry.key === key);

    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({
        key,
        item,
        quantity: 1,
      });
    }

    return acc;
  }, []);

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <section
        className="bag-modal"
        onClick={(e) => e.stopPropagation()}
        aria-label="What's in your bag"
      >

        {/* Header */}
        <div className="bag-header">
          <div className="bag-header-left">
            <span className="bag-brand">WildCompass</span>

            <span className="bag-budget-pill">
              {hasChosenBudget
                ? `Budget ${budget} LE`
                : "Budget — LE"}
            </span>
          </div>

          <div className="bag-header-right">
            <h2 className="bag-title">
              What&apos;s in your bag? {items.length}{" "}
              {items.length === 1 ? "item" : "items"}
            </h2>

            <button
              type="button"
              className="bag-close-btn"
              onClick={onClose}
              aria-label="Close bag"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="bag-content">

          {items.length === 0 ? (
            <div className="bag-empty-state">
              <p>Your bag is empty right now.</p>
              <span>
                Click any product card to add it to your bag.
              </span>
            </div>
          ) : (
            <div className="bag-items-grid">

              {groupedItems.map(({ key, item, quantity }) => (
                <article className="bag-item-card" key={key}>

                  <div className="bag-item-thumb">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <span className="bag-img-placeholder">
                        Image
                      </span>
                    )}
                  </div>

                  <div className="bag-item-info">

                    <h3 className="bag-item-name">
                      {item.name}{" "}
                      {quantity > 1 && (
                        <span>×{quantity}</span>
                      )}
                    </h3>

                    <span className="bag-item-price">
                      {(parseInt(item.price, 10) || 0) * quantity} LE
                    </span>

                    {/* Quantity Controls */}
                    <div className="qty-controls">

                      {/* Decrease */}
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() =>
                          onRemoveItem(item.id ?? item.name)
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      {/* Quantity */}
                      <span className="qty-count">
                        {quantity}
                      </span>

                      {/* Increase */}
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onAddItem(item)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>

                      {/* Remove Entire Item */}
                      <button
                        type="button"
                        className="qty-btn remove-item-btn"
                        onClick={() => onRemoveAllItem(key)}
                        aria-label={`Remove all ${item.name}`}
                        title="Remove item"
                      >
                        &#215;
                      </button>

                    </div>
                  </div>
                </article>
              ))}

            </div>
          )}

          {/* Summary & Actions Sidebar */}
          <aside className="bag-sidebar">

            <div className="bag-summary-card">

              <h3 className="bag-summary-title">
                Kit Summary
              </h3>

              <ul className="bag-summary-list">

                {groupedItems.map(({ key, item, quantity }) => (
                  <li key={`sum-${key}`}>
                    <span>
                      {item.name}{" "}
                      {quantity > 1 && (
                        <strong>×{quantity}</strong>
                      )}
                    </span>

                    <strong>
                      {(parseInt(item.price, 10) || 0) * quantity} LE
                    </strong>
                  </li>
                ))}

              </ul>

              <div className="bag-total-box">

                <div className="bag-total-row">
                  <span>Total</span>
                  <strong>{totalAmount} LE</strong>
                </div>

                {!hasChosenBudget ? (
                  <span className="bag-budget-status neutral">
                    On budget
                  </span>
                ) : (
                  <span
                    className={`bag-budget-status ${
                      isOnBudget ? "on-budget" : "over-budget"
                    }`}
                  >
                    {isOnBudget
                      ? "✓ On budget"
                      : `! Over budget (${budget} LE)`}
                  </span>
                )}

              </div>
            </div>

            {/* Actions */}
            <div className="bag-actions">

              <button
                type="button"
                className="bag-secondary-btn"
                onClick={() =>
                  alert(
                    "Packing tip: Keep heavy items like tents and cookware close to your back, and place first-aid & lighting on top!"
                  )
                }
              >
                See how to pack
              </button>

              <button
                type="button"
                className="bag-primary-btn"
                onClick={() => {
                  if (onCheckout) {
                    onCheckout();
                  }
                }}
              >
                Checkout
              </button>

            </div>
          </aside>

        </div>
      </section>
    </div>
  );
}

export default CartDrawer;