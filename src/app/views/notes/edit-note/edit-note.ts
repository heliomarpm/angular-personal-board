import { Component, inject } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { INote, NotesService } from "../shared";
import { NotificationService } from "@app/shared/components";

@Component({
	selector: "app-edit-note",
	imports: [FormsModule, RouterLink],
	templateUrl: "./edit-note.html",
	styleUrl: "./edit-note.scss",
})
export class EditNote {
	private readonly route = inject(ActivatedRoute);
	private readonly notesService = inject(NotesService);
	private readonly router = inject(Router);
	private readonly notificationService = inject(NotificationService);

	note?: INote;

	ngOnInit(): void {
		const noteId = this.route.snapshot.paramMap.get("id");
		if (!noteId) {
			this.notificationService.error("Invalid note id");
			this.router.navigateByUrl("/notes");
			return;
		}

		const found = this.notesService.get(noteId);
		if (!found) {
			this.notificationService.error("Note not found");
			this.router.navigateByUrl("/notes");
			return;
		}

		this.note = found;
	}

	onFormSubmit(form: NgForm): void {
		if (form.invalid) {
			this.notificationService.error("Please fix validation errors");
			return;
		}

		if (!this.note) {
			return;
		}

		this.notesService.update(this.note.id, form.value);
		this.router.navigateByUrl("/notes");
		this.notificationService.success("Note updated successfully!");
	}

	onDeleteClick(): void {
		if (!this.note) {
			return;
		}

		this.notesService.delete(this.note.id);
		this.router.navigateByUrl("/notes");
	}
}
