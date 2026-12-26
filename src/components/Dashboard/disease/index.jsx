"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import Editor from "@/helpers/Editor";
import sortByPosition from "@/helpers/sortFaqByPosition";

const languages = ["en", "ru", "hy"];
const api = "/api/disease-admin/";

async function request(path, options) {
  const response = await fetch(api + path, options);
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new Error(data?.error || data?.message || "Request failed (" + response.status + ").");
  }
  return data;
}

function RecordForm({ record, label, categoryId, onSave, onCancel }) {
  const [language, setLanguage] = useState("en");
  const [draft, setDraft] = useState({
    title: record.title ?? {},
    description: record.description ?? {},
    alias: record.alias ?? "",
    pos: record.pos ?? (record._id ? "" : "0"),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function updateLocalized(field, value) {
    setDraft((current) => ({
      ...current,
      [field]: { ...current[field], [language]: value },
    }));
  }

  async function submit(event) {
    event.preventDefault();
    const missingLanguage = languages.find((language) =>
      !draft.title[language]?.trim() || !draft.description[language]?.trim());
    if (missingLanguage) {
      setLanguage(missingLanguage);
      setError("Enter a title and description in " + missingLanguage.toUpperCase() + ".");
      return;
    }
    if (!draft.alias.trim()) {
      setError("Enter an alias.");
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onSave({
        ...draft,
        alias: draft.alias.trim(),
        ...(categoryId ? { category_id: categoryId } : {}),
      });
    } catch (error) {
      setError(error.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="mg-b-30">
      <Heading title={(record._id ? "Edit " : "Add ") + label} />
      {error && <p role="alert" className="text-danger">{error}</p>}
      <fieldset disabled={saving}>
        <div className="btn-group mg-b-15" aria-label="Language">
          {languages.map((option) => (
            <button key={option} type="button"
              className={option === language ? "btn btn-primary" : "btn btn-light"}
              aria-pressed={option === language} onClick={() => setLanguage(option)}>
              {option.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="form-group">
          <label htmlFor="disease-title">Title ({language.toUpperCase()})</label>
          <input id="disease-title" className="form-control" value={draft.title[language] ?? ""}
            onChange={(event) => updateLocalized("title", event.target.value)} />
        </div>
        <div className="form-group">
          <label>Description ({language.toUpperCase()})</label>
          <Editor key={language} value={draft.description[language] ?? ""}
            onChange={(value) => updateLocalized("description", value)} />
        </div>
        <div className="form-group">
          <label htmlFor="disease-alias">Alias</label>
          <input id="disease-alias" className="form-control" required value={draft.alias}
            onChange={(event) => setDraft({ ...draft, alias: event.target.value })} />
        </div>
        <div className="form-group">
          <label htmlFor="disease-pos">Position</label>
          <input id="disease-pos" className="form-control" value={draft.pos}
            onChange={(event) => setDraft({ ...draft, pos: event.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary">{saving ? "Saving…" : "Save"}</button>{" "}
        <button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button>
      </fieldset>
    </form>
  );
}

export default function DiseaseDashboard({ categoryId, basePath }) {
	
  const resource = categoryId ? "diseases" : "categories";
  const label = categoryId ? "disease" : "category";
  const [records, setRecords] = useState(null);
  const [category, setCategory] = useState(null);
  const [occupied, setOccupied] = useState(new Set());
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    let active = true;
    const recordsPath = categoryId ? "diseases?category_id=" + categoryId : "categories";
    const contextPath = categoryId ? "categories?id=" + categoryId : "diseases";
    Promise.all([request(recordsPath), request(contextPath)])
      .then(([list, context]) => {
        if (!active) return;
        setRecords(list);
        if (categoryId) setCategory(context);
        else setOccupied(new Set(context.map((disease) => disease.category_id)));
      })
      .catch((error) => { if (active) setError(error.message); });
    return () => { active = false; };
  }, [categoryId]);

  async function save(data) {
    const id = editing._id;
    const saved = await request(id ? resource + "?id=" + id : resource, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setRecords((current) => id ? current.map((item) => item._id === id ? saved : item) : [saved, ...current]);
    setEditing(null);
  }

  async function remove(record) {
    if (!window.confirm("Delete this " + label + "?")) return;
    setDeleting(record._id);
    setError("");
    try {
      await request(resource + "?id=" + record._id, { method: "DELETE" });
      setRecords((current) => current.filter((item) => item._id !== record._id));
    } catch (error) {
      setError(error.message);
    } finally {
      setDeleting(null);
    }
  }

  return (
    <>
      <Navbar />
      <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
        <div className="container">
          <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            {categoryId && <Link href={basePath} className="mg-b-15">Back to categories</Link>}
            <Heading title={categoryId ? (category?.title?.en || "Diseases") : "Disease categories"} />
            {error && <p role="alert" className="text-danger">{error}</p>}
            {records === null && !error && <p>Loading…</p>}
            {records !== null && (editing ? (
              <RecordForm key={editing._id ?? "new"} record={editing} label={label}
                categoryId={categoryId} onSave={save} onCancel={() => setEditing(null)} />
            ) : (
              <>
                <button type="button" className="btn btn-primary align-self-end mg-b-20"
                  disabled={deleting !== null} onClick={() => setEditing({})}>Add {label}</button>
                {records.length === 0 ? <p>{categoryId ? "No diseases yet." : "No categories yet."}</p> : (
                  <div className="table-responsive">
                    <table className="table mg-b-0">
                      <thead>
                        <tr><th>Pos</th><th>Title</th>{!categoryId && <th>Diseases</th>}<th>Actions</th></tr>
                      </thead>
                      <tbody>
                        {sortByPosition(records).map((record) => {
                          const hasChildren = !categoryId && occupied.has(record._id);
                          return (
                            <tr key={record._id}>
                              <td>{record.pos}</td>
                              <td>{record.title?.en || record.title?.hy || record.title?.ru || record.alias}</td>
                              {!categoryId && <td><Link href={basePath + "/" + record._id}>View diseases</Link></td>}
                              <td>
                                <button type="button" className="btn btn-sm btn-light" disabled={deleting !== null}
                                  onClick={() => setEditing(record)}>Edit</button>{" "}
                                <button type="button" className="btn btn-sm btn-danger"
                                  disabled={hasChildren || deleting !== null}
                                  onClick={() => remove(record)}>Delete</button>
                                {hasChildren && <small className="d-block text-muted">Contains diseases</small>}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
