export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-UK", {
        month: "short",
        day: "numeric",
        year: "numeric"
    })
}