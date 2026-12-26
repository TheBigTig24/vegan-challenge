export type UnitCategory = 'volume' | 'weight' | 'count';

export interface MeasurementUnit {
    value: string;
    label: string;
    category: UnitCategory;
    system: string;
}

export const MEASUREMENT_UNITS: readonly MeasurementUnit[] = [
    // weight
    { value: 'g', label: 'Grams (g)', category: 'weight', system: 'si'},
    { value: 'mg', label: 'Milligrams (mg)', category: 'weight', system: 'si'},
    { value: 'kg', label: 'Kilograms (kg)', category: 'weight', system: 'si'},
    { value: 'oz', label: 'Ounces (oz)', category: 'weight', system: 'imp'},
    { value: 'lb', label: 'Pounds (lb)', category: 'weight', system: 'imp'},

    // volume
    { value: 'tsp', label: 'Teaspoons (tsp)', category: 'volume', system: 'imp'},
    { value: 'tbsp', label: 'Tablespoons (tbsp)', category: 'volume', system: 'imp'},
    { value: 'fl oz', label: 'Fluid Ounces (fl oz)', category: 'volume', system: 'imp'},
    { value: 'cups', label: 'Cups (cups)', category: 'volume', system: 'imp'},
    { value: 'pt', label: 'Pints (pt)', category: 'volume', system: 'imp'},
    { value: 'qt', label: 'Quarts (qt)', category: 'volume', system: 'imp'},
    { value: 'gal', label: 'Gallons (gal)', category: 'volume', system: 'imp'},
    { value: 'ml', label: 'Milliliters (ml)', category: 'volume', system: 'si'},
    { value: 'dl', label: 'Deciliters (dl)', category: 'volume', system: 'si'},
    { value: 'L', label: 'Liters (L)', category: 'volume', system: 'si'},

    // count-based
    { value: 'whole', label: 'Whole / Item', category: 'count', system: 'na'},
    { value: 'clove', label: 'Clove', category: 'count', system: 'na'},
    { value: 'stick', label: 'Stick', category: 'count', system: 'na'},
    { value: 'slice', label: 'Slice', category: 'count', system: 'na'},
    { value: 'Bunch', label: 'Bunch', category: 'count', system: 'na'},
    { value: 'Can', label: 'Can', category: 'count', system: 'na'},

] as const;

export type UnitValue = (typeof MEASUREMENT_UNITS)[number]['value'];