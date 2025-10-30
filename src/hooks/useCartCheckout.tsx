async function handleCheckout() {
    try {
        // Validar datos antes de crear la sesión
        if (!cartItems || cartItems.length === 0) {
            throw new Error("No hay artículos en el carrito");
        }

        const session = await createStripeCheckoutSession(cartItems);
        window.location.href = session.url;
    } catch (error) {
        console.error("Error al crear la sesión de pago:", error);
        // Mostrar mensaje de error al usuario
        setError(error instanceof Error ? error.message : "Error desconocido");
    }
}