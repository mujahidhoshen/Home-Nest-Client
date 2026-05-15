// Query builder for API requests
export class QueryBuilder {
  constructor() {
    this.params = {};
  }

  page(pageNumber) {
    this.params.page = pageNumber;
    return this;
  }

  limit(itemsPerPage) {
    this.params.limit = itemsPerPage;
    return this;
  }

  search(term) {
    if (term) {
      this.params.search = term;
    }
    return this;
  }

  sort(field, order = "asc") {
    this.params.sort = field;
    this.params.order = order;
    return this;
  }

  filter(key, value) {
    if (!this.params.filter) {
      this.params.filter = {};
    }
    this.params.filter[key] = value;
    return this;
  }

  select(fields) {
    this.params.select = Array.isArray(fields) ? fields.join(",") : fields;
    return this;
  }

  include(relations) {
    this.params.include = Array.isArray(relations) ? relations.join(",") : relations;
    return this;
  }

  build() {
    return new URLSearchParams(this.params).toString();
  }

  toString() {
    return this.build();
  }
}

export function createQuery() {
  return new QueryBuilder();
}
