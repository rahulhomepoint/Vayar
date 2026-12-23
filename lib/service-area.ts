// The only states Vayar delivers to and supports. Change them here to update the whole site.
export const serviceStates = ["Bihar", "Jharkhand", "West Bengal", "Odisha"]

export const serviceStatesText = `${serviceStates.slice(0, -1).join(", ")} and ${serviceStates.at(-1)}`
