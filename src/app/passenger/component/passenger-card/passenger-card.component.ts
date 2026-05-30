import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { Ipassenger } from '../../model/Ipassenger';
import { PassengerService } from '../../service/passenger.service';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss'],
})
export class PassengerCardComponent implements OnInit {
  @Input() getpassenger!: Ipassenger;
  isInEditMode: boolean = false;

  @ViewChild('passengerFullname') passengerFullname!: ElementRef;
  @Output() emitCheckInFlag: EventEmitter<boolean> =
    new EventEmitter<boolean>();

  constructor(
    private _passengerServicve: PassengerService,
    private _snackbar: SnackbarService,
    private _matDialog: MatDialog,
  ) {}

  ngOnInit(): void {}

  onUpdate() {
    let fullname: string = this.passengerFullname.nativeElement.value;
    if (fullname.length > 0) {
      this.getpassenger.fullname = this.passengerFullname.nativeElement.value;
      this._passengerServicve.onUpadte(this.getpassenger).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this.isInEditMode = false;
        },
      });
    }
  }

  onRemove(removeId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove passenger with id ${removeId}..?`;
    let matRef = this._matDialog.open(GetConfirmComponent, config);
    matRef.afterClosed().subscribe((getConfirmation) => {
      if (getConfirmation === true) {
        this._passengerServicve.onRemove(removeId).subscribe({
          next: (data) => {
            this._snackbar.openSnackbar(data.msg);
            if (this.getpassenger.checkedIn) {
              this.emitCheckInFlag.emit(true);
            }
          },
        });
      }
    });
  }
}
