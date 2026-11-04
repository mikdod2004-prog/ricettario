import { Component, inject, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Category, Difficulty, Recipe } from '../../models/recipe';
import { RecipeService } from '../../services/recipe.service';
import { TranslationService } from '../../services/translation.service';

type IngredientGroup = FormGroup<{ name: FormControl<string>; quantity: FormControl<string> }>;
type StepGroup = FormGroup<{ text: FormControl<string> }>;

@Component({
  selector: 'app-recipe-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './recipe-form.html',
  styleUrl: './recipe-form.scss',
})
export class RecipeForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly recipeService = inject(RecipeService);
  private readonly translation = inject(TranslationService);

  protected readonly saved = signal(false);
  protected readonly submitted = signal(false);
  protected readonly categories: Category[] = ['antipasti', 'primi', 'secondi', 'dolci'];
  protected readonly difficulties: Difficulty[] = ['facile', 'media', 'difficile'];

  protected readonly form = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    category: this.formBuilder.control<Category>('primi', Validators.required),
    difficulty: this.formBuilder.control<Difficulty>('facile', Validators.required),
    minutes: this.formBuilder.control(30, [Validators.required, Validators.min(1), Validators.max(600)]),
    servings: this.formBuilder.control(2, [Validators.required, Validators.min(1), Validators.max(24)]),
    emoji: ['🍲', Validators.required],
    ingredients: this.formBuilder.array([this.createIngredientGroup()]),
    steps: this.formBuilder.array([this.createStepGroup()]),
  });

  protected get ingredients(): FormArray<IngredientGroup> {
    return this.form.controls.ingredients;
  }

  protected get steps(): FormArray<StepGroup> {
    return this.form.controls.steps;
  }

  protected t(key: string): string {
    return this.translation.t(key);
  }

  protected tf(key: string, params: Record<string, string | number>): string {
    return this.translation.tf(key, params);
  }

  protected addIngredient(): void {
    this.ingredients.push(this.createIngredientGroup());
  }

  protected removeIngredient(index: number): void {
    if (this.ingredients.length > 1) {
      this.ingredients.removeAt(index);
    }
  }

  protected addStep(): void {
    this.steps.push(this.createStepGroup());
  }

  protected removeStep(index: number): void {
    if (this.steps.length > 1) {
      this.steps.removeAt(index);
    }
  }

  protected isInvalid(name: string): boolean {
    const control = this.form.controls[name as keyof typeof this.form.controls];
    return this.submitted() && !control.valid;
  }

  protected showError(name: string): string {
    const control = this.form.controls[name as keyof typeof this.form.controls];
    if (control.valid || !control.errors) {
      return '';
    }
    if (control.errors['required']) {
      return this.t('form.required');
    }
    const minLength = control.errors['minlength']?.requiredLength;
    if (minLength) {
      return this.tf('form.tooShort', { n: minLength });
    }
    if (control.errors['min'] !== undefined) {
      return this.tf('form.min', { n: control.errors['min'].min });
    }
    if (control.errors['max'] !== undefined) {
      return this.tf('form.max', { n: control.errors['max'].max });
    }
    return this.t('form.required');
  }

  protected ingredientError(index: number): string {
    return this.ingredients.at(index).valid ? '' : this.t('form.ingredientRequired');
  }

  protected stepError(index: number): string {
    return this.steps.at(index).valid ? '' : this.t('form.stepRequired');
  }

  protected save(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      return;
    }

    const value = this.form.getRawValue();
    const recipe: Recipe = {
      id: `custom-${Date.now()}`,
      title: value.title.trim(),
      description: value.description.trim(),
      category: value.category ?? 'primi',
      difficulty: value.difficulty ?? 'facile',
      minutes: value.minutes ?? 30,
      servings: value.servings ?? 2,
      emoji: value.emoji.trim() || '🍲',
      color: '#e8d9c5',
      publishedAt: new Date().toISOString().slice(0, 10),
      ingredients: value.ingredients.map((ingredient) => ({
        name: ingredient.name.trim(),
        quantity: ingredient.quantity.trim(),
      })),
      steps: value.steps.map((step) => step.text.trim()).filter((text) => text !== ''),
    };

    this.recipeService.addRecipe(recipe);
    this.saved.set(true);
  }

  protected resetForm(): void {
    this.form.reset({
      title: '',
      description: '',
      category: 'primi',
      difficulty: 'facile',
      minutes: 30,
      servings: 2,
      emoji: '🍲',
    });
    this.ingredients.clear();
    this.ingredients.push(this.createIngredientGroup());
    this.steps.clear();
    this.steps.push(this.createStepGroup());
    this.submitted.set(false);
    this.saved.set(false);
  }

  private createIngredientGroup(): IngredientGroup {
    return this.formBuilder.nonNullable.group({
      name: ['', Validators.required],
      quantity: ['', Validators.required],
    });
  }

  private createStepGroup(): StepGroup {
    return this.formBuilder.nonNullable.group({
      text: ['', Validators.required],
    });
  }
}
