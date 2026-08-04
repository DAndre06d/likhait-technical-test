import React, { useState } from "react";
import { Modal, Button, TextField } from "../vibes";
import { createCategory } from "../services/api";

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCategoryCreated: () => void;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({
  isOpen,
  onClose,
  onCategoryCreated,
}) => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setName("");
    setError("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Category name cannot be empty");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      await createCategory(name.trim());
      setName("");
      onCategoryCreated();
      handleClose();
    } catch (err: any) {
      setError(err.message || "Failed to create category");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add New Category">
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "16px" }}
      >
        <TextField
          label="Category Name"
          placeholder="e.g. Subscriptions, Gaming, Fitness"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={error}
          fullWidth
          required
        />
        <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Add Category"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
