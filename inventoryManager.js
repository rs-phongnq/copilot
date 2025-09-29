/**
 * Product class to represent individual inventory items
 */
class Product {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
        this.id = this.generateId();
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    updateTimestamp() {
        this.updatedAt = new Date();
    }

    getTotalValue() {
        return this.price * this.quantity;
    }

    isInStock() {
        return this.quantity > 0;
    }
}

/**
 * Enhanced InventoryManager class for managing product inventory
 * Provides comprehensive product management with validation and error handling
 */
class InventoryManager {
    constructor() {
        this.products = new Map(); // Using Map for better performance with lookups
        this.productCount = 0;
    }

    /**
     * Validates product input parameters
     * @param {string} name - Product name
     * @param {number} price - Product price
     * @param {number} quantity - Product quantity
     * @throws {TypeError|RangeError} When validation fails
     */
    _validateProductInput(name, price, quantity) {
        // Validate name
        if (typeof name !== 'string') {
            throw new TypeError('Product name must be a string');
        }
        if (name.trim().length === 0) {
            throw new RangeError('Product name cannot be empty');
        }
        if (name.length > 100) {
            throw new RangeError('Product name cannot exceed 100 characters');
        }

        // Validate price
        if (typeof price !== 'number' || isNaN(price)) {
            throw new TypeError('Price must be a valid number');
        }
        if (price < 0) {
            throw new RangeError('Price cannot be negative');
        }
        if (price > 1000000) {
            throw new RangeError('Price cannot exceed 1,000,000');
        }

        // Validate quantity
        if (typeof quantity !== 'number' || isNaN(quantity)) {
            throw new TypeError('Quantity must be a valid number');
        }
        if (!Number.isInteger(quantity)) {
            throw new TypeError('Quantity must be an integer');
        }
        if (quantity < 0) {
            throw new RangeError('Quantity cannot be negative');
        }
        if (quantity > 1000000) {
            throw new RangeError('Quantity cannot exceed 1,000,000');
        }
    }

    /**
     * Normalizes product name for consistent lookups
     * @param {string} name - Product name to normalize
     * @returns {string} Normalized name
     */
    _normalizeName(name) {
        return name.trim().toLowerCase();
    }

    /**
     * Adds a new product to the inventory
     * @param {string} name - Product name
     * @param {number} price - Product price
     * @param {number} quantity - Product quantity
     * @returns {Product} The created product
     * @throws {Error} When product already exists or validation fails
     */
    addProduct(name, price, quantity) {
        this._validateProductInput(name, price, quantity);
        
        const normalizedName = this._normalizeName(name);
        
        if (this.products.has(normalizedName)) {
            throw new Error(`Product '${name}' already exists`);
        }

        const product = new Product(name.trim(), price, quantity);
        this.products.set(normalizedName, product);
        this.productCount++;
        
        return product;
    }

    /**
     * Removes a product from the inventory
     * @param {string} name - Product name to remove
     * @returns {Product} The removed product
     * @throws {Error} When product is not found
     */
    removeProduct(name) {
        if (typeof name !== 'string') {
            throw new TypeError('Product name must be a string');
        }

        const normalizedName = this._normalizeName(name);
        
        if (!this.products.has(normalizedName)) {
            throw new Error(`Product '${name}' not found`);
        }

        const product = this.products.get(normalizedName);
        this.products.delete(normalizedName);
        this.productCount--;
        
        return product;
    }

    /**
     * Updates an existing product's properties
     * @param {string} name - Product name to update
     * @param {Object} updates - Object containing fields to update
     * @param {number} [updates.price] - New price
     * @param {number} [updates.quantity] - New quantity
     * @param {string} [updates.name] - New name
     * @returns {Product} The updated product
     * @throws {Error} When product is not found or validation fails
     */
    updateProduct(name, updates) {
        if (typeof name !== 'string') {
            throw new TypeError('Product name must be a string');
        }
        if (!updates || typeof updates !== 'object') {
            throw new TypeError('Updates must be an object');
        }

        const normalizedName = this._normalizeName(name);
        const product = this.products.get(normalizedName);
        
        if (!product) {
            throw new Error(`Product '${name}' not found`);
        }

        // Validate updates before applying
        const validFields = ['price', 'quantity', 'name'];
        const updateKeys = Object.keys(updates);
        
        if (updateKeys.length === 0) {
            throw new RangeError('At least one field must be provided for update');
        }

        // Check for invalid fields
        const invalidFields = updateKeys.filter(key => !validFields.includes(key));
        if (invalidFields.length > 0) {
            throw new Error(`Invalid update fields: ${invalidFields.join(', ')}`);
        }

        // Create a temporary object to validate all updates
        const tempProduct = {
            name: updates.name !== undefined ? updates.name : product.name,
            price: updates.price !== undefined ? updates.price : product.price,
            quantity: updates.quantity !== undefined ? updates.quantity : product.quantity
        };

        this._validateProductInput(tempProduct.name, tempProduct.price, tempProduct.quantity);

        // Handle name change (requires map key update)
        if (updates.name !== undefined && updates.name.trim() !== product.name) {
            const newNormalizedName = this._normalizeName(updates.name);
            
            // Check if new name conflicts with existing product
            if (this.products.has(newNormalizedName)) {
                throw new Error(`Product '${updates.name}' already exists`);
            }
            
            // Update the map key
            this.products.delete(normalizedName);
            product.name = updates.name.trim();
            this.products.set(newNormalizedName, product);
        }

        // Apply other updates
        if (updates.price !== undefined) {
            product.price = updates.price;
        }
        if (updates.quantity !== undefined) {
            product.quantity = updates.quantity;
        }

        product.updateTimestamp();
        return product;
    }

    /**
     * Retrieves a product by name
     * @param {string} name - Product name to find
     * @returns {Product|null} The product or null if not found
     */
    getProduct(name) {
        if (typeof name !== 'string') {
            return null;
        }
        
        const normalizedName = this._normalizeName(name);
        return this.products.get(normalizedName) || null;
    }

    /**
     * Lists all products in the inventory
     * @param {Object} [options] - Listing options
     * @param {string} [options.sortBy] - Field to sort by ('name', 'price', 'quantity', 'createdAt')
     * @param {string} [options.order] - Sort order ('asc' or 'desc')
     * @param {boolean} [options.inStockOnly] - Only return products in stock
     * @returns {Product[]} Array of products
     */
    listProducts(options = {}) {
        let products = Array.from(this.products.values());

        // Filter by stock status
        if (options.inStockOnly) {
            products = products.filter(product => product.isInStock());
        }

        // Sort products
        if (options.sortBy) {
            const validSortFields = ['name', 'price', 'quantity', 'createdAt', 'updatedAt'];
            if (!validSortFields.includes(options.sortBy)) {
                throw new Error(`Invalid sort field. Valid options: ${validSortFields.join(', ')}`);
            }

            products.sort((a, b) => {
                let valueA = a[options.sortBy];
                let valueB = b[options.sortBy];

                if (typeof valueA === 'string') {
                    valueA = valueA.toLowerCase();
                    valueB = valueB.toLowerCase();
                }

                if (options.order === 'desc') {
                    return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
                } else {
                    return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
                }
            });
        }

        return products;
    }

    /**
     * Adjusts product quantity (add or subtract)
     * @param {string} name - Product name
     * @param {number} adjustment - Quantity to add (positive) or subtract (negative)
     * @returns {Product} The updated product
     */
    adjustQuantity(name, adjustment) {
        if (typeof adjustment !== 'number' || !Number.isInteger(adjustment)) {
            throw new TypeError('Adjustment must be an integer');
        }

        const product = this.getProduct(name);
        if (!product) {
            throw new Error(`Product '${name}' not found`);
        }

        const newQuantity = product.quantity + adjustment;
        if (newQuantity < 0) {
            throw new RangeError('Adjustment would result in negative quantity');
        }

        return this.updateProduct(name, { quantity: newQuantity });
    }

    /**
     * Gets inventory statistics
     * @returns {Object} Inventory statistics
     */
    getInventoryStats() {
        const products = this.listProducts();
        
        return {
            totalProducts: this.productCount,
            totalValue: products.reduce((sum, product) => sum + product.getTotalValue(), 0),
            totalItems: products.reduce((sum, product) => sum + product.quantity, 0),
            inStockProducts: products.filter(product => product.isInStock()).length,
            outOfStockProducts: products.filter(product => !product.isInStock()).length,
            averagePrice: this.productCount > 0 ? 
                products.reduce((sum, product) => sum + product.price, 0) / this.productCount : 0
        };
    }

    /**
     * Searches products by name (partial match)
     * @param {string} searchTerm - Term to search for
     * @returns {Product[]} Matching products
     */
    searchProducts(searchTerm) {
        if (typeof searchTerm !== 'string' || searchTerm.trim().length === 0) {
            return [];
        }

        const normalizedTerm = searchTerm.toLowerCase().trim();
        return this.listProducts().filter(product => 
            product.name.toLowerCase().includes(normalizedTerm)
        );
    }

    /**
     * Clears all products from inventory
     * @returns {number} Number of products removed
     */
    clearInventory() {
        const count = this.productCount;
        this.products.clear();
        this.productCount = 0;
        return count;
    }
}

module.exports = { InventoryManager, Product };