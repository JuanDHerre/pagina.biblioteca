import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookFooter } from './book-footer';

describe('BookFooter', () => {
  let component: BookFooter;
  let fixture: ComponentFixture<BookFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookFooter],
    }).compileComponents();

    fixture = TestBed.createComponent(BookFooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
