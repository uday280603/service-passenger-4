import { Component, Input, OnInit } from '@angular/core';
import { Ipassenger } from '../../model/Ipassenger';

@Component({
  selector: 'app-passenge-count',
  templateUrl: './passenge-count.component.html',
  styleUrls: ['./passenge-count.component.scss']
})
export class PassengeCountComponent implements OnInit {
  @Input() totalCheckInPassenger !: number;
  @Input() getCheckInpassenger !: number;

  constructor() { }

  ngOnInit(): void {
  }

}
