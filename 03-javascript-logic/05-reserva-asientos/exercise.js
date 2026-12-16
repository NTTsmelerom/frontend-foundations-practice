
export function canReserve(requestedSeats, occupiedSeats, maxSeatsPerBooking) {
  if (requestedSeats.length === 0) {
    return {ok: false, reason: 'Debes solicitar al menos un asiento'}
  }

  if (requestedSeats.length > maxSeatsPerBooking) {
    return {ok: false, reason: 'No puedes reservar más de ' + maxSeatsPerBooking + ' asientos por reserva'}
  }

  var uniqueSeats = new Set(requestedSeats)
  if (uniqueSeats.size !== requestedSeats.length) {
    return {ok: false, reason: 'No puedes repetir el mismo asiento en la petición'}
  }

  var conflict = requestedSeats.find(seat => occupiedSeats.includes(seat))
  if (conflict) {
    return {ok: false, reason: 'El asiento ' + conflict + ' ya está ocupado'}
  }

  return {ok: true}

}
