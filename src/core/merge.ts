export function deepMerge(target: any, source: any) {
    for (const key of Object.keys(source)) {
      const value = source[key];
  
      if (
        value &&
        typeof value === "object" &&
        !Array.isArray(value)
      ) {
        if (!target[key]) target[key] = {};
        deepMerge(target[key], value);
      } else {
        target[key] = value;
      }
    }
  
    return target;
  }