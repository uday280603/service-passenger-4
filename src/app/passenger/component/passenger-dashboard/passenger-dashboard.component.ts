import { Component, OnInit } from '@angular/core';
import { Ipassenger } from '../../model/Ipassenger';
import { PassengerService } from '../../service/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {

  checkInArr : Ipassenger[] = [];

  getAllpassengers : Ipassenger[] = [];

  constructor( private  _passengerService : PassengerService) { }

  ngOnInit(): void {

    this.getAllpass()
  }

  getAllpass(){
    this._passengerService.fetchAll()
    .subscribe({
      next : data =>{
        this.getAllpassengers = data;
         this.getCheckInPassenger()
      }
    })

  }

  getCheckInPassenger(){
    this.checkInArr = this.getAllpassengers.filter(p =>{
      return p.checkedIn
    })
  }
  getCheinFlag(flag : boolean){
    this.getCheckInPassenger()

  }

  trackByFun(index : number , item  : Ipassenger){
    return item.id
  }

}
