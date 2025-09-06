/**
 * The name display component
 * 
 * @author Jack Örnefjord <jo223se@student.lnu.se>
 * @version 1.0.0
 */

const template = document.createElement('template')
template.innerHTML = `
  <style>
      div{
        display: flex;
        align-items: center;
        flex-direction: column;
      }
      p{
        visibility: hidden;
        font-size: 20px;
        border: solid 1px black;
        background-color: azure;
        padding: 3px;
      }
  </style>
  <div>
    <h2>Put in your name to display it in a cool way!</h2>
      <header>
        <input type="text" name="" id="nameInput">
        <button>Display</button>
      </header>
    <p id="displayer"></p>
  </div>
`

customElements.define('name-display',
  /**
   * Represents a name-display component
   */
  class extends HTMLElement{
    /**
     * The name input
     */
    #input
    /**
     * The button element
     */
    #btn
    /**
     * The name displayer
     */
    #displayer
    /**
     * The array storing the display name
     */
    #nameArray
    /**
     * Represent the change in the displayer
     */
    #intervalId
    /**
     * Creates an instance of the current type.
     */
    constructor () {
      super()

      // Attach a shadow DOM tree to this element and
      // append the template to the shadow root.
      this.attachShadow({ mode: 'open' })
        .appendChild(template.content.cloneNode(true))
    
      // Define variables
      this.#input = this.shadowRoot.getElementById('nameInput')
      this.#btn = this.shadowRoot.querySelector('button')
      this.#displayer = this.shadowRoot.getElementById('displayer')
      this.#nameArray = []
    }

    /**
     * Called after the element is inserted into the DOM.
     */
    connectedCallback(){
      this.#btn.addEventListener('click', () => this.startDisplay())
    }

    /**
     * Starts the name displayer
     */
    startDisplay(){
      this.#displayer.textContent = this.#input.value
      this.#nameArray = this.#displayer.textContent.split('')
      this.#displayer.style.visibility = 'visible'
      clearInterval(this.#intervalId)
      this.#intervalId = setInterval(() => {
        this.#nameArray.push(this.#nameArray.shift())
        this.#displayer.textContent = this.#nameArray.join('')
      }, 300)
    }
  }
)