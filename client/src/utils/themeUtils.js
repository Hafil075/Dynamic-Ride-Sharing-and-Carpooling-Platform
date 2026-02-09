export const applyTheme = (theme) => {
    const root = document.documentElement;
    Object.keys(theme.colors).forEach((key) => {
        root.style.setProperty(`--color-${key}`, theme.colors[key]);
    });
};
