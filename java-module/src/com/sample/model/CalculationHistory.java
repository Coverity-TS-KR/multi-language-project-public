package com.sample.model;

import java.util.ArrayList;
import java.util.List;

/**
 * CalculationHistory.java - Stores calculation history
 */
public class CalculationHistory {

    public static class Entry {
        private final String expression;
        private final String result;
        private final long timestamp;

        public Entry(String expression, String result) {
            this.expression = expression;
            this.result = result;
            this.timestamp = System.currentTimeMillis();
        }

        public String getExpression() { return expression; }
        public String getResult() { return result; }
        public long getTimestamp() { return timestamp; }

        @Override
        public String toString() {
            return String.format("[%d] %s = %s", timestamp, expression, result);
        }
    }

    private final List<Entry> entries = new ArrayList<>();
    private static final int MAX_HISTORY = 100;

    public void addEntry(String expression, String result) {
        if (entries.size() >= MAX_HISTORY) {
            entries.remove(0);
        }
        entries.add(new Entry(expression, result));
    }

    public List<Entry> getEntries() {
        return new ArrayList<>(entries);
    }

    public Entry getLastEntry() {
        if (entries.isEmpty()) return null;
        return entries.get(entries.size() - 1);
    }

    public void clear() {
        entries.clear();
    }

    public int size() {
        return entries.size();
    }
}
