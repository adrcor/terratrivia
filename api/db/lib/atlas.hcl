env "local" {
  src = "file://db/schema.sql"
  dev = "postgres://atlas:atlas@localhost:5678/atlas?sslmode=disable&search_path=public"
  migration {
    dir = "file://db/migrations"
  }
  format {
    migrate {
      diff = "{{ sql . \"  \" }}"
    }
  }
}
