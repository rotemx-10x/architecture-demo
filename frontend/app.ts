interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

// A tiny helper around fetch: sends JSON, returns the parsed JSON response.
async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return (res.status === 204 ? undefined : await res.json()) as T;
}

const $ = (id: string) => document.getElementById(id) as HTMLInputElement;
const form = $("product-form") as unknown as HTMLFormElement;
const nameInput = $("name");
const priceInput = $("price");
const quantityInput = $("quantity");
const submitBtn = $("submit-btn") as unknown as HTMLButtonElement;
const cancelBtn = $("cancel-btn") as unknown as HTMLButtonElement;
const rows = $("product-rows");

const currency = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" });
let editingId: string | null = null; // null = the form adds a new product

function resetForm(): void {
  editingId = null;
  form.reset();
  submitBtn.textContent = "Add product";
  cancelBtn.hidden = true;
}

function startEdit(p: Product): void {
  editingId = p.id;
  nameInput.value = p.name;
  priceInput.value = String(p.price);
  quantityInput.value = String(p.quantity);
  submitBtn.textContent = "Save changes";
  cancelBtn.hidden = false;
}

function cell(text: string, className = ""): HTMLTableCellElement {
  const td = document.createElement("td");
  td.textContent = text; // textContent (not innerHTML) so product names can't inject HTML
  td.className = className;
  return td;
}

function button(label: string, className: string, onClick: () => void): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.className = className;
  b.textContent = label;
  b.addEventListener("click", onClick);
  return b;
}

async function loadProducts(): Promise<void> {
  const products = await api<Product[]>("/api/products");
  rows.replaceChildren();
  if (products.length === 0) {
    const td = cell("No products yet. Add one above.", "empty");
    td.colSpan = 5;
    const tr = document.createElement("tr");
    tr.append(td);
    rows.append(tr);
    return;
  }
  for (const p of products) {
    const actions = cell("", "row-actions");
    actions.append(
      button("Edit", "small", () => startEdit(p)),
      button("Delete", "small danger", async () => {
        await api(`/api/products/${p.id}`, "DELETE");
        if (editingId === p.id) resetForm();
        await loadProducts();
      })
    );
    const tr = document.createElement("tr");
    tr.append(cell(p.id, "id"), cell(p.name), cell(currency.format(p.price), "num"), cell(String(p.quantity), "num"), actions);
    rows.append(tr);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const product = { name: nameInput.value, price: Number(priceInput.value), quantity: Number(quantityInput.value) };
  if (editingId === null) await api("/api/products", "POST", product);
  else await api(`/api/products/${editingId}`, "PUT", product);
  resetForm();
  await loadProducts();
});

cancelBtn.addEventListener("click", resetForm);

async function init(): Promise<void> {
  const info = await api<{ adapter: string }>("/api/info");
  $("adapter-badge").textContent = `Adapter: ${info.adapter}`;
  await loadProducts();
}

init();
