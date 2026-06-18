/**
 * utils.js - Utility functions for data formatting and validation
 */

const Utils = {
    /**
     * Format a number with thousands separator
     */
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },

    /**
     * Convert result to JSON response format
     */
    toResponse(operation, params, result) {
        return {
            success: true,
            operation,
            params,
            result,
            timestamp: new Date().toISOString()
        };
    },

    /**
     * Create an error response
     */
    toErrorResponse(operation, message) {
        return {
            success: false,
            operation,
            error: message,
            timestamp: new Date().toISOString()
        };
    },

    /**
     * Validate numeric input
     */
    isValidNumber(value) {
        return typeof value === 'number' && !isNaN(value) && isFinite(value);
    },

    /**
     * Deep clone an object
     */
    deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    },

    /**
     * Generate a summary table string
     */
    generateTable(data, headers) {
        const colWidths = headers.map((h, i) => {
            const maxDataWidth = Math.max(...data.map(row => String(row[i]).length));
            return Math.max(h.length, maxDataWidth);
        });

        const separator = colWidths.map(w => '-'.repeat(w + 2)).join('+');
        const formatRow = (row) =>
            row.map((cell, i) => ` ${String(cell).padEnd(colWidths[i])} `).join('|');

        const lines = [
            formatRow(headers),
            separator,
            ...data.map(row => formatRow(row))
        ];
        return lines.join('\n');
    }
};

module.exports = Utils;
